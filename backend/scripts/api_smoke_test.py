"""End-to-end smoke test for the local FastAPI application.

Run from backend after PostgreSQL and Uvicorn are running:
    python scripts/api_smoke_test.py
"""

import os
import sys
import time
import hashlib
import hmac
import uuid
from pathlib import Path

BASE_URL = os.getenv('API_URL', 'http://127.0.0.1:8000')
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

import httpx
from sqlalchemy import delete, select

from app.db import SessionLocal
from app.config import settings
from app.models import ListingPlan, ListingPurchase, User
IMAGE = ROOT / 'uploads' / 'properties' / '4' / '5ca0663eb778427f8123752bc1fc37af.jpg'
VIDEO = ROOT / 'uploads' / 'properties' / '4' / '2db26f639d2c4e89b68d4b54ad8134ba.mp4'


def main() -> None:
    failures: list[str] = []
    client = httpx.Client(base_url=BASE_URL, timeout=20, follow_redirects=False)
    test_email = f'api-smoke-{time.time_ns()}@example.com'
    created_ids: list[int] = []

    def check(name: str, method: str, path: str, expected: int | tuple[int, ...], **kwargs):
        response = client.request(method, path, **kwargs)
        expected_codes = (expected,) if isinstance(expected, int) else expected
        if response.status_code not in expected_codes:
            failures.append(f'{name}: expected {expected_codes}, got {response.status_code}: {response.text[:300]}')
        print(f'{response.status_code:3} {name}')
        return response

    check('health', 'GET', '/health', 200)
    categories = check('property categories', 'GET', '/api/property-categories?offset=0&limit=100', 200).json()
    amenities = check('amenities', 'GET', '/api/amenities?offset=0&limit=100', 200).json()
    locations = check('locations', 'GET', '/api/locations?limit=10', 200).json()
    states = check('states', 'GET', '/api/states', 200).json()
    check('cities', 'GET', f"/api/cities?state_id={states[0]['id']}", 200)
    properties = check('public properties', 'GET', '/api/properties?offset=0&limit=100', 200).json()
    property_record = None
    if properties:
        property_record = check('public property detail', 'GET', f"/api/properties/{properties[0]['id']}", 200).json()
    else:
        print('200 public property detail skipped (database intentionally empty)')
    check('missing property', 'GET', '/api/properties/999999', 404)
    check('google status', 'GET', '/api/auth/google/status', 200)
    check('invalid google callback state', 'GET', '/api/auth/google/callback?code=test&state=invalid', 400)
    check('unauthenticated current user', 'GET', '/api/auth/me', 401)
    check('weak password validation', 'POST', '/api/auth/register', 422, json={'email': f'weak-{time.time_ns()}@example.com', 'password': '12345678'})

    for origin in ('http://localhost:5173', 'http://127.0.0.1:5173'):
        response = client.options('/api/states', headers={'Origin': origin, 'Access-Control-Request-Method': 'GET'})
        if response.status_code != 200:
            failures.append(f'CORS {origin}: expected 200, got {response.status_code}')
        print(f'{response.status_code:3} CORS {origin}')

    for path in (property_record or {}).get('images', [])[:1] + ([property_record['video_path']] if property_record and property_record.get('video_path') else []):
        check(f'media {path}', 'HEAD', path, 200)

    registration = check('register test user', 'POST', '/api/auth/register', 201, json={'email': test_email, 'password': 'SmokeTest123!'})
    user_token = None
    user_headers = None
    user_property_id = None
    if registration.status_code == 201:
        user_login = check('test user login', 'POST', '/api/auth/login', 200, json={'email': test_email, 'password': 'SmokeTest123!'})
        user_token = user_login.json().get('access_token')
        if user_token:
            user_headers = {'Authorization': f'Bearer {user_token}'}
            check('test user current user', 'GET', '/api/auth/me', 200, headers=user_headers)
            check('test user profile update', 'PUT', '/api/auth/profile', 200, headers=user_headers, json={'password': 'SmokeTest456!'})
            check('listing plans', 'GET', '/api/listing-plans', 200, headers=user_headers)
            check('listing credits before payment', 'GET', '/api/my/listing-credits', 200, headers=user_headers)
            check('listing blocked without payment', 'POST', '/api/my/properties', 402, headers=user_headers, json={
                'title': 'Unpaid Smoke Listing', 'description': 'This listing must be blocked until a plan is paid.',
                'listing_type': 'sale', 'property_type': 'Apartment', 'price': 1000000, 'currency': 'INR',
                'location': 'Smoke Locality', 'city': 'Bengaluru', 'state': 'Karnataka', 'country': 'India',
                'area': 1000, 'furnished': 'No', 'amenities': [], 'images': [],
            })

    admin_login = check('admin login', 'POST', '/api/auth/login', 200, json={'email': 'admin@gmail.com', 'password': 'Admin@12345'})
    admin_token = admin_login.json().get('access_token') if admin_login.status_code == 200 else None
    if not admin_token:
        failures.append('admin login did not return an access token')
    else:
        admin_headers = {'Authorization': f'Bearer {admin_token}'}
        check('admin current user', 'GET', '/api/auth/me', 200, headers=admin_headers)
        check('admin audit logs', 'GET', '/api/admin/audit-logs?limit=20', 200, headers=admin_headers)
        check('admin payment summary', 'GET', '/api/admin/listing-payments/summary', 200, headers=admin_headers)
        check('admin payment records', 'GET', '/api/admin/listing-payments?limit=20', 200, headers=admin_headers)
        check('admin properties', 'GET', '/api/admin/properties', 200, headers=admin_headers)
        check('admin employees', 'GET', '/api/admin/employees', 200, headers=admin_headers)
        check('admin users', 'GET', '/api/admin/users?role=user', 200, headers=admin_headers)
        check('admin owners', 'GET', '/api/admin/users?role=owner', 200, headers=admin_headers)
        if registration.status_code == 201:
            approved_user = check('admin approve user account separately', 'POST', f"/api/admin/user-approvals/{registration.json()['id']}/approve", 200, headers=admin_headers)
            if approved_user.status_code == 200 and approved_user.json().get('account_status') != 'approved':
                failures.append('user account approval did not set account_status=approved')
        check('pending reviews', 'GET', '/api/admin/property-reviews/pending', 200, headers=admin_headers)
        check('admin wishlist ids', 'GET', '/api/wishlist/ids', 200, headers=admin_headers)
        check('admin wishlist list', 'GET', '/api/wishlist', 200, headers=admin_headers)

        if user_headers:
            with SessionLocal() as db:
                plan = db.scalar(select(ListingPlan).where(ListingPlan.code == 'single'))
                if plan is None:
                    failures.append('single listing plan was not seeded')
                else:
                    order_id = f'order_smoke_{uuid.uuid4().hex}'
                    purchase = ListingPurchase(user_id=registration.json()['id'], plan_id=plan.id, razorpay_order_id=order_id, amount_paise=plan.amount_paise, total_slots=plan.property_limit, remaining_slots=plan.property_limit, status='created')
                    db.add(purchase)
                    db.commit()
                    if settings.razorpay_key_secret:
                        payment_id = f'pay_smoke_{uuid.uuid4().hex}'
                        signature = hmac.new(settings.razorpay_key_secret.encode(), f'{order_id}|{payment_id}'.encode(), hashlib.sha256).hexdigest()
                        check('verify listing payment', 'POST', '/api/payments/verify', 200, headers=user_headers, json={'razorpay_order_id': order_id, 'razorpay_payment_id': payment_id, 'razorpay_signature': signature})
                    else:
                        purchase.status = 'paid'
                        purchase.paid_at = __import__('datetime').datetime.utcnow()
                        db.commit()
            check('listing credits after payment', 'GET', '/api/my/listing-credits', 200, headers=user_headers)
            user_payload = {
                'title': 'Customer Smoke Listing', 'description': 'Temporary customer listing for end-to-end API testing.',
                'listing_type': 'rent', 'property_type': 'Apartment', 'price': 25000,
                'is_negotiable': False, 'negotiable_price': None, 'rent_advance_months': 2, 'currency': 'INR',
                'location': 'Smoke Locality', 'city': 'Bengaluru', 'state': 'Karnataka', 'country': 'India',
                'bedrooms': 2, 'bathrooms': 2, 'area': 1000, 'area_unit': 'sqft',
                'furnished': 'No', 'parking': 1, 'year_built': 2024,
                'amenities': ['Gymnasium'], 'images': [],
            }
            customer_property = check('customer create pending property', 'POST', '/api/my/properties', 201, headers=user_headers, json=user_payload)
            if customer_property.status_code == 201:
                user_property_id = customer_property.json()['id']
                created_ids.append(user_property_id)
                if customer_property.json().get('status') != 'pending':
                    failures.append('customer property was not created with pending status')
                with IMAGE.open('rb') as image, VIDEO.open('rb') as video:
                    customer_media = check('customer property media upload', 'POST', f'/api/my/properties/{user_property_id}/media', 200, headers=user_headers, files=[('images', ('customer.jpg', image, 'image/jpeg')), ('video', ('customer.mp4', video, 'video/mp4'))], data={'map_location': 'https://maps.google.com/?q=Bengaluru'})
                if customer_media.status_code == 200:
                    for path in customer_media.json().get('images', []) + ([customer_media.json()['video_path']] if customer_media.json().get('video_path') else []):
                        check(f'customer uploaded media {path}', 'HEAD', path, 200)
                check('customer pending property visible to admin', 'GET', '/api/admin/property-reviews/pending', 200, headers=admin_headers)
                approved = check('admin approve customer property', 'POST', f'/api/admin/property-reviews/{user_property_id}/approve', 200, headers=admin_headers, json={'notes': 'Smoke test customer approval'})
                if approved.status_code == 200 and approved.json().get('status') != 'verified':
                    failures.append('approved customer property was not marked verified')
                current_after_approval = check('customer becomes owner after approval', 'GET', '/api/auth/me', 200, headers=user_headers)
                if current_after_approval.status_code == 200 and current_after_approval.json().get('role') != 'owner':
                    failures.append('customer role did not change to owner after approval')
                check('customer property is public after approval', 'GET', f'/api/properties/{user_property_id}', 200)
                check('delete customer smoke property', 'DELETE', f'/api/admin/properties/{user_property_id}', 204, headers=admin_headers)

        payload = {
            'title': 'API Smoke Test Property', 'description': 'Temporary property for end-to-end API testing.',
            'listing_type': 'sale', 'property_type': 'Apartment', 'price': 1000000,
            'is_negotiable': True, 'negotiable_price': 950000, 'currency': 'INR',
            'location': 'Test Locality', 'city': 'Bengaluru', 'state': 'Karnataka', 'country': 'India',
            'bedrooms': 2, 'bathrooms': 2, 'area': 1000, 'area_unit': 'sqft',
            'furnished': 'Yes', 'parking': 1, 'year_built': 2024,
            'amenities': ['Gymnasium'], 'images': [],
        }
        created = check('admin create property', 'POST', '/api/admin/properties', 201, headers=admin_headers, json=payload)
        if created.status_code == 201:
            property_id = created.json()['id']
            created_ids.append(property_id)
            check('admin update property', 'PUT', f'/api/admin/properties/{property_id}', 200, headers=admin_headers, json=payload)
            check('admin partial update', 'PATCH', f'/api/admin/properties/{property_id}/partial', 200, headers=admin_headers, json={'title': 'Updated Smoke Property'})
            with IMAGE.open('rb') as image, VIDEO.open('rb') as video:
                media = check('property media upload', 'POST', f'/api/admin/properties/{property_id}/media', 200, headers=admin_headers, files=[('images', ('test.jpg', image, 'image/jpeg')), ('video', ('test.mp4', video, 'video/mp4'))], data={'map_location': 'https://maps.google.com/?q=Bengaluru'})
            if media.status_code == 200:
                for path in media.json().get('images', []) + ([media.json()['video_path']] if media.json().get('video_path') else []):
                    check(f'uploaded media {path}', 'HEAD', path, 200)
            check('publish property', 'POST', f'/api/admin/properties/{property_id}/publish', 200, headers=admin_headers)
            check('public created property', 'GET', f'/api/properties/{property_id}', 200)
            wishlist = check('add wishlist', 'POST', f'/api/wishlist/{property_id}', 201, headers=admin_headers)
            if wishlist.status_code == 201:
                check('wishlist ids after add', 'GET', '/api/wishlist/ids', 200, headers=admin_headers)
                check('remove wishlist', 'DELETE', f'/api/wishlist/{property_id}', 204, headers=admin_headers)

            check('delete property', 'DELETE', f'/api/admin/properties/{property_id}', 204, headers=admin_headers)

        draft = check('create draft', 'POST', '/api/admin/properties/draft', 201, headers=admin_headers, json={'title': 'Smoke Draft', 'description': 'Temporary draft for API testing.', 'listing_type': 'rent', 'property_type': 'Apartment'})
        if draft.status_code == 201:
            draft_id = draft.json()['id']
            created_ids.append(draft_id)
            check('update draft', 'PATCH', f'/api/admin/properties/{draft_id}/draft', 200, headers=admin_headers, json={'title': 'Updated Smoke Draft'})
            check('approve review', 'POST', f'/api/admin/property-reviews/{draft_id}/approve', 200, headers=admin_headers, json={'notes': 'Smoke test approval'})
            check('delete draft property', 'DELETE', f'/api/admin/properties/{draft_id}', 204, headers=admin_headers)

    invalid_employee = check('employee validation', 'POST', '/api/admin/employees', 422, headers={'Authorization': f'Bearer {admin_token}'} if admin_token else {}, json={})

    with SessionLocal() as db:
        db.execute(delete(ListingPurchase).where(ListingPurchase.user_id.in_(select(User.id).where(User.email == test_email))))
        db.execute(delete(User).where(User.email == test_email))
        db.commit()

    if failures:
        print('\nFAILURES:')
        for failure in failures:
            print(f'- {failure}')
        raise SystemExit(1)
    print(f'\nPASS: {len(categories)} categories, {len(amenities)} amenities, {len(locations)} locations in sample, {len(properties)} initial properties verified.')


if __name__ == '__main__':
    main()
