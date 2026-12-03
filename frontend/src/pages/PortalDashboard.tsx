import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle, ArrowUpRight, Bath, BedDouble, Bell, Building2, CheckCircle2, Clock, Download, FileText, Home, LayoutDashboard, LogOut, MapPin, Maximize, Menu, Plus, Search, TrendingUp, Wrench, X, XCircle,
} from 'lucide-react';
import { apiRequest, clearToken, getMediaUrl, type AuthUser } from '@/utils/auth';
import PropertyListingWizard, { type ListingPayload, type ListingPlanCode } from '@/components/PropertyListingWizard';
import { payForListing } from '@/utils/payments';

const myProperties: { id: number; name: string; tenant: string; rent: string; status: string; due: string; image: string }[] = [];
const maintenance: { id: number; property: string; issue: string; priority: string; status: string; date: string }[] = [];
const documents: { name: string; size: string; date: string }[] = [];

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', key: 'overview' },
  { icon: Home, label: 'My Properties', key: 'properties' },
  { icon: TrendingUp, label: 'Rent Status', key: 'rent' },
  { icon: Wrench, label: 'Maintenance', key: 'maintenance' },
  { icon: FileText, label: 'Documents', key: 'documents' },
  { icon: Plus, label: 'List a Property', key: 'submit' },
];

const statusStyles: Record<string, string> = {
  Paid: 'bg-green-50 text-green-700',
  Pending: 'bg-gold-50 text-gold-700',
  Open: 'bg-red-50 text-red-700',
  'In Progress': 'bg-blue-50 text-blue-700',
  Resolved: 'bg-green-50 text-green-700',
};

export default function PortalDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const queryKey = searchParams.toString();
  const initialActive = searchParams.get('action') === 'list' ? 'submit' : 'properties';
  const paymentNotice = (location.state as { paymentNotice?: PaymentNotice } | null)?.paymentNotice;
  const [user, setUser] = useState<AuthUser | null>(null);
  const [active, setActive] = useState(initialActive);
  const [mobileNav, setMobileNav] = useState(false);
  const [editingProperty, setEditingProperty] = useState<OwnerProperty | null>(null);

  useEffect(() => {
    apiRequest<AuthUser>('/api/auth/me').then((account) => {
      if (account.role !== 'owner' && account.role !== 'user') { clearToken(); navigate('/'); return; }
      setUser(account);
      setActive(initialActive);
    }).catch(() => { clearToken(); navigate('/portal'); });
  }, [navigate, initialActive, queryKey]);

  const signOut = () => { clearToken(); navigate('/portal'); };

  return (
    <div className="min-h-screen bg-navy-50 flex">
      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-navy-800 text-white z-40 transition-transform ${mobileNav ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 flex items-center gap-2.5 border-b border-navy-700">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-gold-500 text-navy-900">
              <Building2 size={22} />
            </span>
            <span className="font-heading text-xl font-bold">Prop<span className="text-gold-500">Hub</span></span>
          </Link>
        </div>
        <nav className="p-4 space-y-1">
          {navItems.filter((item) => item.key === 'properties' || item.key === 'submit').map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                onClick={() => { setEditingProperty(null); setActive(item.key); setMobileNav(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-heading font-medium transition-colors ${
                  active === item.key ? 'bg-gold-500 text-navy-900' : 'text-navy-100 hover:bg-navy-700'
                }`}
              >
                <Icon size={19} />
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="absolute bottom-0 inset-x-0 p-4 border-t border-navy-700">
          <button onClick={signOut} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-heading font-medium text-navy-100 hover:bg-navy-700 transition-colors">
            <LogOut size={19} />
            Sign Out
          </button>
        </div>
      </aside>

      {mobileNav && <div className="fixed inset-0 bg-navy-900/50 z-30 lg:hidden" onClick={() => setMobileNav(false)} />}

      {/* Main */}
      <div className="flex-1 min-w-0">
        {/* Topbar */}
        <header className="bg-white border-b border-navy-100 px-5 lg:px-8 py-4 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileNav((n) => !n)} className="lg:hidden text-navy-700">
              {mobileNav ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400" size={18} />
              <input
                placeholder="Search properties, documents..."
                className="pl-10 pr-4 py-2.5 rounded-xl bg-navy-50 border border-transparent focus:border-gold-400 focus:bg-white outline-none transition-colors text-sm w-72 text-navy-800 placeholder:text-navy-400"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-navy-600 hover:text-navy-900">
              <Bell size={22} />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gold-500 text-navy-900 text-[10px] font-bold flex items-center justify-center">3</span>
            </button>
            <div className="flex items-center gap-3">
              <img
                src="https://images.pexels.com/photos/26150470/pexels-photo-26150470.jpeg?auto=compress&cs=tinysrgb&h=80&w=80"
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover ring-2 ring-gold-200"
              />
              <div className="hidden sm:block">
                <p className="text-sm font-heading font-bold text-navy-800">{user?.email || 'Account'}</p>
                <p className="text-xs uppercase text-navy-500">{user?.role || 'User'}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="p-5 lg:p-8">
          {active === 'properties' && <PropertiesSection onEdit={(property) => { setEditingProperty(property); setActive('submit'); }} />}
          {active === 'submit' && <OwnerListingSection property={editingProperty} onDone={() => { setEditingProperty(null); setActive('properties'); }} />}
        </main>
      </div>
      {paymentNotice && <PaymentResultModal notice={paymentNotice} onClose={() => navigate('/portal/dashboard?view=properties', { replace: true, state: null })} />}
    </div>
  );
}

type PaymentNotice = { type: 'success' | 'failure'; title: string; message: string };

function PaymentResultModal({ notice, onClose }: { notice: PaymentNotice; onClose: () => void }) {
  const success = notice.type === 'success';
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/70 px-5 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="payment-result-title">
    <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">
      <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${success ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>{success ? <CheckCircle2 size={34} /> : <XCircle size={34} />}</div>
      <h2 id="payment-result-title" className="mt-5 text-2xl font-bold text-navy-800">{notice.title}</h2>
      <p className="mt-3 leading-6 text-navy-500">{notice.message}</p>
      <button type="button" onClick={onClose} className={`mt-7 w-full rounded-xl px-5 py-3 font-semibold ${success ? 'bg-gold-500 text-navy-900 hover:bg-gold-400' : 'bg-navy-800 text-white hover:bg-navy-900'}`}>View My Properties</button>
    </div>
  </div>;
}

function OwnerListingSection({ property, onDone }: { property: OwnerProperty | null; onDone: () => void }) {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const submit = async (payload: ListingPayload, images: File[], video: File | null, mapLocation: string, planCode: ListingPlanCode | null) => {
    setMessage(''); setError('');
    let paymentCompleted = false;
    try {
      if (planCode) {
        await payForListing(planCode);
        paymentCompleted = true;
      }
      const saved = property ? await apiRequest<OwnerProperty>(`/api/my/properties/${property.id}`, { method: 'PUT', body: JSON.stringify(payload) }) : await apiRequest<OwnerProperty>('/api/my/properties', { method: 'POST', body: JSON.stringify(payload) });
      const formData = new FormData(); images.forEach((file) => formData.append('images', file)); if (video) formData.append('video', video); formData.append('map_location', mapLocation);
      if (images.length || video || mapLocation !== (property?.map_location || '')) await apiRequest<OwnerProperty>(`/api/my/properties/${saved.id}/media`, { method: 'POST', body: formData });
      if (property) { onDone(); return; }
      navigate('/portal/dashboard?view=properties', { replace: true, state: { paymentNotice: { type: 'success', title: planCode ? 'Payment successful' : 'Property submitted', message: planCode ? 'Your payment was successful and your property was submitted for administrator review.' : 'Your listing was submitted for administrator review using your available listing credit.' } satisfies PaymentNotice } });
    } catch (requestError) {
      const detail = requestError instanceof Error ? requestError.message : 'Unable to submit property';
      if (planCode && !paymentCompleted) navigate('/portal/dashboard?view=properties', { replace: true, state: { paymentNotice: { type: 'failure', title: 'Payment not completed', message: detail } satisfies PaymentNotice } });
      else if (planCode && paymentCompleted) navigate('/portal/dashboard?view=properties', { replace: true, state: { paymentNotice: { type: 'failure', title: 'Listing could not be submitted', message: `Payment was successful, but the property could not be submitted. Your listing credit remains available. ${detail}` } satisfies PaymentNotice } });
      else setError(detail);
    }
  };
  const initialForm: Partial<ListingPayload> | undefined = property ? { title: property.title, description: property.description, listing_type: property.listing_type as ListingPayload['listing_type'], property_type: property.property_type, price: property.price, currency: property.currency, location: property.location, city: property.city, state: property.state || '', country: 'India', bedrooms: property.bedrooms, bathrooms: property.bathrooms, area: property.area, area_unit: property.area_unit, images: property.images || [] } : undefined;
  return <div>{message && <p className="mb-5 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">{message}</p>}{error && <p className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}<PropertyListingWizard key={property?.id || 'new'} initialForm={initialForm} initialMapLocation={property?.map_location || ''} paymentRequired={!property} title={property ? 'Edit and resubmit property' : 'List a property'} onSubmit={submit} onCancel={onDone} /></div>;
}

// Legacy portal sections remain available for future owner features.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function SubmitPropertySection() {
  const [categories, setCategories] = useState<{ name: string }[]>([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', listing_type: 'sale', property_type: '', price: '', location: '', city: '', state: '', country: 'India', bedrooms: '0', bathrooms: '0', area: '', furnished: '', parking: '0' });
  useEffect(() => { apiRequest<{ name: string }[]>('/api/property-categories?offset=0&limit=100').then(setCategories).catch(() => undefined); }, []);
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));
  const submit = async (event: React.FormEvent) => {
    event.preventDefault(); setMessage(''); setError(''); setSubmitting(true);
    try {
      await apiRequest('/api/my/properties', { method: 'POST', body: JSON.stringify({ ...form, price: Number(form.price), bedrooms: Number(form.bedrooms), bathrooms: Number(form.bathrooms), area: Number(form.area), parking: Number(form.parking), amenities: [], images: [] }) });
      setMessage('Property submitted for admin review.'); setForm((current) => ({ ...current, title: '', description: '', price: '', location: '', city: '', state: '', area: '' }));
    } catch (requestError) { setError(requestError instanceof Error ? requestError.message : 'Unable to submit property'); } finally { setSubmitting(false); }
  };
  return <form onSubmit={submit} className="max-w-4xl rounded-2xl border border-navy-100 bg-white p-7 shadow-premium-lg"><h1 className="font-heading text-2xl font-bold text-navy-800">List a property</h1><p className="mt-2 text-navy-500">Your listing will be reviewed by the administrator before publication.</p><div className="mt-7 grid gap-4 sm:grid-cols-2"><input required minLength={2} placeholder="Property title" value={form.title} onChange={(event) => update('title', event.target.value)} className={portalInput} /><select required value={form.listing_type} onChange={(event) => update('listing_type', event.target.value)} className={portalInput}><option value="sale">Sale</option><option value="rent">Rent</option><option value="lease">Lease</option></select><select required value={form.property_type} onChange={(event) => update('property_type', event.target.value)} className={portalInput}><option value="">Select category</option>{categories.map((category) => <option key={category.name}>{category.name}</option>)}</select><input required type="number" min="1" placeholder="Price" value={form.price} onChange={(event) => update('price', event.target.value)} className={portalInput} /><input required placeholder="Address / locality" value={form.location} onChange={(event) => update('location', event.target.value)} className={portalInput} /><input required placeholder="City" value={form.city} onChange={(event) => update('city', event.target.value)} className={portalInput} /><input placeholder="State" value={form.state} onChange={(event) => update('state', event.target.value)} className={portalInput} /><input required placeholder="Country" value={form.country} onChange={(event) => update('country', event.target.value)} className={portalInput} /><input required type="number" min="1" placeholder="Area in sqft" value={form.area} onChange={(event) => update('area', event.target.value)} className={portalInput} /><input type="number" min="0" placeholder="Bedrooms" value={form.bedrooms} onChange={(event) => update('bedrooms', event.target.value)} className={portalInput} /><input type="number" min="0" placeholder="Bathrooms" value={form.bathrooms} onChange={(event) => update('bathrooms', event.target.value)} className={portalInput} /><input type="number" min="0" placeholder="Parking spaces" value={form.parking} onChange={(event) => update('parking', event.target.value)} className={portalInput} /><textarea required minLength={10} placeholder="Description" value={form.description} onChange={(event) => update('description', event.target.value)} rows={6} className={`${portalInput} sm:col-span-2`} /></div>{message && <p className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">{message}</p>}{error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}<button disabled={submitting} className="mt-6 rounded-lg bg-gold-500 px-6 py-3 font-heading font-semibold text-navy-900">{submitting ? 'Submitting…' : 'Submit for review'}</button></form>;
}

const portalInput = 'w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm outline-none focus:border-gold-400';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function OverviewSection() {
  const cards: { label: string; value: string; icon: typeof Home; accent: string }[] = [];
  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy-800 mb-1">Welcome back</h1>
      <p className="text-navy-500 mb-8">Here is a snapshot of your portfolio today.</p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {cards.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl p-6 border border-navy-100 shadow-premium"
            >
              <div className={`w-12 h-12 rounded-xl ${c.accent} flex items-center justify-center mb-4`}>
                <Icon size={24} />
              </div>
              <p className="font-heading text-3xl font-bold text-navy-800">{c.value}</p>
              <p className="text-sm text-navy-500 mt-1">{c.label}</p>
            </motion.div>
          );
        })}
      </div>
      <div className="bg-white rounded-2xl p-6 border border-navy-100 shadow-premium">
        <h3 className="font-heading font-bold text-navy-800 mb-4">Recent Maintenance Requests</h3>
        <div className="space-y-3">
          {maintenance.slice(0, 3).map((m) => (
            <div key={m.id} className="flex items-center justify-between p-4 rounded-xl bg-navy-50">
              <div>
                <p className="font-medium text-navy-800 text-sm">{m.issue}</p>
                <p className="text-xs text-navy-500">{m.property} · {m.date}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-heading font-semibold ${statusStyles[m.status]}`}>{m.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PropertiesSection({ onEdit }: { onEdit: (property: OwnerProperty) => void }) {
  const [properties, setProperties] = useState<OwnerProperty[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    apiRequest<OwnerProperty[]>('/api/my/properties').then(setProperties).finally(() => setLoading(false));
  }, []);
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy-800">My Listing Details</h1>
          <p className="text-navy-500">Approved, pending, and rejected listings are shown here.</p>
        </div>
      </div>
      {loading && <div className="rounded-2xl bg-white p-8 text-center text-navy-500">Loading your listing…</div>}
      {!loading && properties.length === 0 && <div className="rounded-2xl border border-dashed border-navy-200 bg-white p-12 text-center text-navy-500">No listings are available yet.</div>}
      <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">{properties.map((property, index) => <OwnerPropertyCard key={property.id} property={property} index={index} onEdit={onEdit} />)}</div>
    </div>
  );
}

interface OwnerProperty {
  id: number; title: string; description: string; listing_type: string; property_type: string; price: number; currency: string;
  location: string; city: string; state?: string; bedrooms: number; bathrooms: number; area: number; area_unit: string;
  images: string[]; status: string; review_notes?: string | null; video_path?: string | null; map_location?: string | null;
}

function OwnerPropertyCard({ property, index, onEdit }: { property: OwnerProperty; index: number; onEdit: (property: OwnerProperty) => void }) {
  const image = getMediaUrl(property.images?.[0] || 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=940');
  const verified = property.status === 'verified';
  const content = <>
    <div className="relative h-60 overflow-hidden"><img src={image} alt={property.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" /><div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-900/70 via-transparent to-transparent" /><div className="absolute left-4 top-4 flex flex-wrap gap-2"><span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold capitalize text-navy-800">{property.listing_type}</span><span className={`rounded-full px-3 py-1 text-[11px] font-semibold capitalize ${verified ? 'bg-green-100 text-green-700' : 'bg-gold-100 text-gold-800'}`}>{property.status}</span></div><div className="pointer-events-none absolute bottom-4 left-4 text-white"><p className="text-xs uppercase tracking-wider text-gold-300">{property.property_type}</p><p className="font-heading text-2xl font-bold">{property.currency} {Number(property.price).toLocaleString('en-IN')}{property.listing_type === 'rent' ? ' / month' : ''}</p></div></div>
    <div className="p-6"><div className="mb-2 flex items-center gap-1.5 text-sm text-navy-500"><MapPin size={15} className="text-gold-600" />{property.location}, {property.city}</div><h3 className="mb-3 font-heading text-lg font-bold text-navy-800">{property.title}</h3><p className="line-clamp-2 text-sm leading-6 text-navy-600">{property.description}</p>{property.status === 'rejected' && property.review_notes && <div className="mt-4 rounded-lg bg-red-50 p-3 text-xs leading-5 text-red-700"><strong>Admin feedback:</strong> {property.review_notes}</div>}<div className="mt-5 flex items-center justify-between border-t border-navy-100 pt-4"><div className="flex items-center gap-4 text-sm text-navy-600"><span className="flex items-center gap-1.5"><BedDouble size={17} className="text-navy-400" />{property.bedrooms}</span><span className="flex items-center gap-1.5"><Bath size={17} className="text-navy-400" />{property.bathrooms}</span><span className="flex items-center gap-1.5"><Maximize size={17} className="text-navy-400" />{property.area} {property.area_unit}</span></div><div className="flex items-center gap-2">{verified && <Link to={`/properties/${property.id}`} aria-label={`View ${property.title}`} className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-50 text-navy-700"><ArrowUpRight size={18} /></Link>}<button type="button" onClick={(event) => { event.preventDefault(); onEdit(property); }} className="rounded-lg bg-gold-100 px-3 py-2 text-xs font-semibold text-gold-800">{property.status === 'rejected' ? 'Edit & resubmit' : 'Edit'}</button></div></div></div>
  </>;
  return <motion.article initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: (index % 3) * 0.1 }} className="group overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-premium transition-shadow hover:-translate-y-1 hover:shadow-premium-lg">{content}</motion.article>;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function RentSection() {
  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy-800 mb-1">Rent Status</h1>
      <p className="text-navy-500 mb-8">Monthly rent collection across your portfolio.</p>
      <div className="bg-white rounded-2xl border border-navy-100 shadow-premium overflow-hidden">
        <div className="grid grid-cols-4 px-6 py-4 bg-navy-800 text-white font-heading font-semibold text-sm">
          <span>Property</span><span>Rent</span><span>Due Date</span><span>Status</span>
        </div>
        {myProperties.map((p) => (
          <div key={p.id} className="grid grid-cols-4 px-6 py-5 border-t border-navy-100 items-center hover:bg-navy-50/50 transition-colors">
            <span className="font-medium text-navy-800 text-sm">{p.name}</span>
            <span className="text-navy-700">{p.rent}</span>
            <span className="text-navy-500 text-sm">{p.due}</span>
            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-heading font-semibold w-fit ${statusStyles[p.status]}`}>
              {p.status === 'Paid' ? <CheckCircle2 size={13} /> : p.status === 'Pending' ? <Clock size={13} /> : <AlertCircle size={13} />}
              {p.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function MaintenanceSection() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy-800">Maintenance Requests</h1>
          <p className="text-navy-500">Track and manage all maintenance across your properties.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-800 text-white text-sm font-heading font-semibold hover:bg-navy-900 transition-colors">
          <Plus size={18} /> New Request
        </button>
      </div>
      <div className="space-y-4">
        {maintenance.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl p-6 border border-navy-100 shadow-premium flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <h3 className="font-heading font-bold text-navy-800">{m.issue}</h3>
              <p className="text-sm text-navy-500 mt-1">{m.property} · Reported {m.date}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-xs font-heading font-semibold ${
                m.priority === 'High' ? 'bg-red-50 text-red-700' : m.priority === 'Medium' ? 'bg-gold-50 text-gold-700' : 'bg-blue-50 text-blue-700'
              }`}>{m.priority} priority</span>
              <span className={`px-3 py-1 rounded-full text-xs font-heading font-semibold ${statusStyles[m.status]}`}>{m.status}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function DocumentsSection() {
  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy-800 mb-1">Documents</h1>
      <p className="text-navy-500 mb-8">Your tenancy agreements, statements, and certificates.</p>
      <div className="grid sm:grid-cols-2 gap-4">
        {documents.map((d, i) => (
          <motion.div
            key={d.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl p-5 border border-navy-100 shadow-premium flex items-center gap-4 hover:shadow-premium-lg transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-navy-50 text-navy-700 flex items-center justify-center shrink-0">
              <FileText size={24} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-navy-800 text-sm truncate">{d.name}</p>
              <p className="text-xs text-navy-400">{d.size} · {d.date}</p>
            </div>
            <button className="w-10 h-10 rounded-lg bg-navy-50 text-navy-700 flex items-center justify-center hover:bg-gold-500 hover:text-navy-900 transition-colors shrink-0">
              <Download size={18} />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
