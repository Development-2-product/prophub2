import hashlib
import hmac
import uuid
from datetime import datetime

import httpx
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from ..config import settings
from ..db import get_db
from ..dependencies import require_roles
from ..models import ListingPlan, ListingPurchase, User
from ..schemas import AdminListingPaymentResponse, AdminListingPaymentSummaryResponse, AdminPlanSalesResponse, ListingOrderRequest, ListingOrderResponse, ListingPaymentResponse, ListingPaymentVerifyRequest, ListingPlanResponse

router = APIRouter(tags=['listing payments'])


@router.get('/api/admin/listing-payments/summary', response_model=AdminListingPaymentSummaryResponse)
def admin_payment_summary(admin: User = Depends(require_roles('admin')), db: Session = Depends(get_db)) -> AdminListingPaymentSummaryResponse:
    rows = db.execute(select(ListingPurchase, ListingPlan).join(ListingPlan, ListingPlan.id == ListingPurchase.plan_id)).all()
    summary = {'total_transactions': len(rows), 'successful_payments': 0, 'pending_payments': 0, 'total_amount_paise': 0, 'properties_purchased': 0, 'remaining_properties': 0}
    plan_sales: dict[str, AdminPlanSalesResponse] = {}
    for purchase, plan in rows:
        if purchase.status == 'paid':
            summary['successful_payments'] += 1
            summary['total_amount_paise'] += purchase.amount_paise
            summary['properties_purchased'] += purchase.total_slots
            summary['remaining_properties'] += purchase.remaining_slots
            sale = plan_sales.setdefault(plan.code, AdminPlanSalesResponse(plan_code=plan.code, plan_name=plan.name, successful_payments=0, amount_paise=0, properties_purchased=0))
            sale.successful_payments += 1
            sale.amount_paise += purchase.amount_paise
            sale.properties_purchased += purchase.total_slots
        else:
            summary['pending_payments'] += 1
    return AdminListingPaymentSummaryResponse(**summary, plan_sales=sorted(plan_sales.values(), key=lambda item: item.plan_code))


@router.get('/api/admin/listing-payments', response_model=list[AdminListingPaymentResponse])
def admin_payment_records(limit: int = 100, admin: User = Depends(require_roles('admin')), db: Session = Depends(get_db)) -> list[AdminListingPaymentResponse]:
    safe_limit = max(1, min(limit, 500))
    rows = db.execute(select(ListingPurchase, ListingPlan, User).join(ListingPlan, ListingPlan.id == ListingPurchase.plan_id).join(User, User.id == ListingPurchase.user_id).order_by(ListingPurchase.created_at.desc()).limit(safe_limit)).all()
    return [AdminListingPaymentResponse(id=purchase.id, user_email=user.email, plan_code=plan.code, plan_name=plan.name, amount_paise=purchase.amount_paise, total_slots=purchase.total_slots, remaining_slots=purchase.remaining_slots, status=purchase.status, razorpay_order_id=purchase.razorpay_order_id, razorpay_payment_id=purchase.razorpay_payment_id, created_at=purchase.created_at, paid_at=purchase.paid_at) for purchase, plan, user in rows]


@router.get('/api/listing-plans', response_model=list[ListingPlanResponse])
def list_plans(db: Session = Depends(get_db)) -> list[ListingPlan]:
    return list(db.scalars(select(ListingPlan).where(ListingPlan.is_active.is_(True)).order_by(ListingPlan.property_limit)).all())


@router.get('/api/my/listing-credits')
def listing_credits(user: User = Depends(require_roles('user', 'owner', 'employee')), db: Session = Depends(get_db)) -> dict[str, int]:
    remaining = db.scalar(select(func.coalesce(func.sum(ListingPurchase.remaining_slots), 0)).where(ListingPurchase.user_id == user.id, ListingPurchase.status == 'paid')) or 0
    return {'remaining_properties': int(remaining)}


@router.post('/api/payments/orders', response_model=ListingOrderResponse)
def create_listing_order(payload: ListingOrderRequest, user: User = Depends(require_roles('user', 'owner', 'employee')), db: Session = Depends(get_db)) -> ListingOrderResponse:
    if not settings.razorpay_key_id or not settings.razorpay_key_secret:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail='Razorpay is not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to backend/.env.')
    plan = db.scalar(select(ListingPlan).where(ListingPlan.code == payload.plan_code, ListingPlan.is_active.is_(True)))
    if plan is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Listing plan not found')
    receipt = f'listing_{user.id}_{uuid.uuid4().hex[:20]}'
    try:
        with httpx.Client(timeout=15, auth=(settings.razorpay_key_id, settings.razorpay_key_secret)) as client:
            response = client.post(f'{settings.razorpay_api_url}/orders', json={'amount': plan.amount_paise, 'currency': 'INR', 'receipt': receipt, 'notes': {'user_id': str(user.id), 'plan_code': plan.code}})
            response.raise_for_status()
            order = response.json()
    except (httpx.HTTPError, ValueError) as exc:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail='Unable to create the Razorpay order. Try again.') from exc
    purchase = ListingPurchase(user_id=user.id, plan_id=plan.id, razorpay_order_id=order['id'], amount_paise=plan.amount_paise, total_slots=plan.property_limit, remaining_slots=plan.property_limit, status='created')
    db.add(purchase)
    db.commit()
    return ListingOrderResponse(order_id=order['id'], key_id=settings.razorpay_key_id, amount_paise=plan.amount_paise, plan_code=plan.code, property_limit=plan.property_limit)


@router.post('/api/payments/verify', response_model=ListingPaymentResponse)
def verify_listing_payment(payload: ListingPaymentVerifyRequest, user: User = Depends(require_roles('user', 'owner', 'employee')), db: Session = Depends(get_db)) -> ListingPaymentResponse:
    purchase = db.scalar(select(ListingPurchase).where(ListingPurchase.razorpay_order_id == payload.razorpay_order_id, ListingPurchase.user_id == user.id).with_for_update())
    if purchase is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Payment order not found')
    if purchase.status == 'paid':
        plan = db.get(ListingPlan, purchase.plan_id)
        remaining = db.scalar(select(func.coalesce(func.sum(ListingPurchase.remaining_slots), 0)).where(ListingPurchase.user_id == user.id, ListingPurchase.status == 'paid')) or 0
        return ListingPaymentResponse(status='paid', plan_code=plan.code, properties_added=purchase.total_slots, remaining_properties=int(remaining))
    digest = hmac.new(settings.razorpay_key_secret.encode(), f'{purchase.razorpay_order_id}|{payload.razorpay_payment_id}'.encode(), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(digest, payload.razorpay_signature):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail='Invalid Razorpay payment signature')
    purchase.razorpay_payment_id = payload.razorpay_payment_id
    purchase.status = 'paid'
    purchase.paid_at = datetime.utcnow()
    db.commit()
    plan = db.get(ListingPlan, purchase.plan_id)
    remaining = db.scalar(select(func.coalesce(func.sum(ListingPurchase.remaining_slots), 0)).where(ListingPurchase.user_id == user.id, ListingPurchase.status == 'paid')) or 0
    return ListingPaymentResponse(status='paid', plan_code=plan.code, properties_added=purchase.total_slots, remaining_properties=int(remaining))
