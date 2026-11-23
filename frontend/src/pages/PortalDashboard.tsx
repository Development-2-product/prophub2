import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Building2, LayoutDashboard, Home, Wrench, FileText, LogOut, Bell, Search,
  TrendingUp, CheckCircle2, Clock, AlertCircle, Download, Plus, Menu, X,
} from 'lucide-react';
import { apiRequest, clearToken, getMediaUrl, type AuthUser } from '@/utils/auth';
import PropertyListingWizard, { type ListingPayload } from '@/components/PropertyListingWizard';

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
  const [user, setUser] = useState<AuthUser | null>(null);
  const [active, setActive] = useState('overview');
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    apiRequest<AuthUser>('/api/auth/me').then((account) => {
      if (account.role !== 'owner' && account.role !== 'user') { clearToken(); navigate('/'); return; }
      setUser(account);
      setActive('properties');
    }).catch(() => { clearToken(); navigate('/portal'); });
  }, [navigate]);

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
                onClick={() => { setActive(item.key); setMobileNav(false); }}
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
          {active === 'properties' && <PropertiesSection />}
          {active === 'submit' && <OwnerListingSection />}
        </main>
      </div>
    </div>
  );
}

function OwnerListingSection() {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const submit = async (payload: ListingPayload, images: File[], video: File | null, mapLocation: string) => {
    setMessage(''); setError('');
    try {
      const saved = await apiRequest<OwnerProperty>('/api/my/properties', { method: 'POST', body: JSON.stringify(payload) });
      const formData = new FormData(); images.forEach((file) => formData.append('images', file)); if (video) formData.append('video', video); formData.append('map_location', mapLocation);
      await apiRequest<OwnerProperty>(`/api/my/properties/${saved.id}/media`, { method: 'POST', body: formData });
      setMessage('Property submitted for administrator review.');
    } catch (requestError) { setError(requestError instanceof Error ? requestError.message : 'Unable to submit property'); }
  };
  return <div>{message && <p className="mb-5 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">{message}</p>}{error && <p className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}<PropertyListingWizard onSubmit={submit} onCancel={() => undefined} /></div>;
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

function PropertiesSection() {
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
          <p className="text-navy-500">Only your approved property listings are shown here.</p>
        </div>
      </div>
      {loading && <div className="rounded-2xl bg-white p-8 text-center text-navy-500">Loading your listing…</div>}
      {!loading && properties.length === 0 && <div className="rounded-2xl border border-dashed border-navy-200 bg-white p-12 text-center text-navy-500">No approved listings are available yet.</div>}
      <div className="grid gap-6">
        {properties.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl overflow-hidden border border-navy-100 shadow-premium hover:shadow-premium-lg transition-shadow"
          >
            <img src={getMediaUrl(p.images?.[0] || 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=940')} alt={p.title} className="w-full h-52 object-cover" />
            <div className="p-5">
              <div className="flex items-start justify-between gap-4"><div><h3 className="font-heading text-xl font-bold text-navy-800 mb-1">{p.title}</h3><p className="text-sm text-navy-500">{p.location}, {p.city}{p.state ? `, ${p.state}` : ''}</p></div><span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold capitalize text-green-700">{p.status}</span></div>
              <p className="mt-4 text-sm leading-6 text-navy-600">{p.description}</p>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-navy-100">
                <span className="font-heading font-bold text-navy-800">{p.currency} {Number(p.price).toLocaleString('en-IN')} {p.listing_type === 'rent' ? '/ month' : ''}</span>
                <span className="text-sm text-navy-500">{p.bedrooms} beds · {p.bathrooms} baths · {p.area} {p.area_unit}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

interface OwnerProperty {
  id: number; title: string; description: string; listing_type: string; price: number; currency: string;
  location: string; city: string; state?: string; bedrooms: number; bathrooms: number; area: number; area_unit: string;
  images: string[]; status: string;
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
