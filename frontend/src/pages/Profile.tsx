import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, UserCircle } from 'lucide-react';
import PropertyCard from '@/components/sections/PropertyCard';
import type { Property } from '@/data/properties';
import { apiRequest, clearToken, getMediaUrl, type AuthUser } from '@/utils/auth';

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [wishlist, setWishlist] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiRequest<AuthUser>('/api/auth/me'),
      apiRequest<ApiProperty[]>('/api/wishlist'),
    ]).then(([account, records]) => {
      setUser(account);
      setWishlist(records.map(toProperty));
    }).catch(() => { clearToken(); navigate('/portal'); }).finally(() => setLoading(false));
  }, [navigate]);

  const signOut = () => { clearToken(); navigate('/'); };

  if (loading) return <main className="min-h-screen bg-navy-50 px-5 pt-40 text-center text-navy-500">Loading profile…</main>;

  return (
    <main className="min-h-screen bg-navy-50 px-5 pb-24 pt-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="h-fit rounded-2xl bg-white p-6 shadow-premium">
            <UserCircle className="text-gold-600" size={42} />
            <h1 className="mt-4 break-words font-heading text-xl font-bold text-navy-800">My Profile</h1>
            <p className="mt-2 break-words text-sm text-navy-500">{user?.email}</p>
            <p className="mt-3 inline-flex rounded-full bg-gold-50 px-3 py-1 text-xs font-semibold capitalize text-gold-700">{user?.role}</p>
            {user?.role === 'user' && <Link to="/portal/dashboard?action=list" className="mt-6 block rounded-xl bg-gold-500 px-4 py-3 text-center text-sm font-semibold text-navy-900">List your property</Link>}
            {user?.role === 'owner' && <Link to="/portal/dashboard?action=list" className="mt-6 block rounded-xl bg-gold-500 px-4 py-3 text-center text-sm font-semibold text-navy-900">List your property</Link>}
            {user?.role === 'employee' && <Link to="/portal/employee?action=list" className="mt-6 block rounded-xl bg-gold-500 px-4 py-3 text-center text-sm font-semibold text-navy-900">List your property</Link>}
            {user?.role === 'admin' && <Link to="/portal/admin" className="mt-6 block rounded-xl bg-navy-800 px-4 py-3 text-center text-sm font-semibold text-white">Open admin portal</Link>}
            <button onClick={signOut} className="mt-3 w-full rounded-xl border border-navy-200 px-4 py-3 text-sm font-semibold text-navy-700 hover:bg-navy-50">Sign out</button>
          </aside>
          <section>
            <div className="mb-8 flex items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Saved properties</p><h2 className="mt-2 font-heading text-3xl font-bold text-navy-800">My Wishlist</h2><p className="mt-2 text-navy-500">Properties you saved for later.</p></div><Heart className="hidden text-gold-500 sm:block" size={34} /></div>
            {wishlist.length > 0 ? <div className="grid gap-7 sm:grid-cols-2">{wishlist.map((property, index) => <PropertyCard key={property.id} property={property} index={index} />)}</div> : <div className="rounded-2xl border border-dashed border-navy-200 bg-white p-14 text-center"><Heart className="mx-auto text-navy-300" size={40} /><h3 className="mt-4 font-heading text-xl font-bold text-navy-800">Your wishlist is empty</h3><p className="mt-2 text-navy-500">Use the heart on any verified property to save it here.</p><Link to="/properties" className="mt-6 inline-block rounded-xl bg-gold-500 px-5 py-3 font-semibold text-navy-900">Browse properties</Link></div>}
          </section>
        </div>
      </div>
    </main>
  );
}

interface ApiProperty { id: number; title: string; description: string; listing_type: string; property_type: string; price: number; currency: string; location: string; city: string; state?: string; country: string; bedrooms: number; bathrooms: number; area: number; parking: number; year_built?: number; amenities: string[]; images: string[]; video_path?: string; map_location?: string; status: string; }

function toProperty(item: ApiProperty): Property {
  const image = getMediaUrl(item.images[0] || 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=940');
  return { id: item.id, title: item.title, price: `${item.currency} ${item.price.toLocaleString('en-IN')}${item.listing_type === 'rent' ? ' / month' : ''}`, priceValue: item.price, location: item.location, state: item.state, type: item.property_type, bedrooms: item.bedrooms, bathrooms: item.bathrooms, area: item.area, image, tags: [item.listing_type, 'Verified'], description: item.description, gallery: item.images.length ? item.images.map(getMediaUrl) : [image], video: item.video_path ? getMediaUrl(item.video_path) : '', amenities: item.amenities, yearBuilt: item.year_built ?? 0, parking: item.parking, tenure: item.listing_type, status: item.status, mapLocation: item.map_location, neighborhood: `${item.city}, ${item.state || item.country}` };
}
