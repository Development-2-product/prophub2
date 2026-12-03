import { useEffect, useState } from 'react';
import { Check, Image, Upload, Video } from 'lucide-react';
import { apiRequest } from '@/utils/auth';

export type ListingPayload = {
  title: string; description: string; listing_type: 'sale' | 'rent' | 'lease'; property_type: string;
  price: number; is_negotiable: boolean; negotiable_price: number | null; rent_advance_months: number | null;
  currency: string; location: string; city: string; state: string; country: string; bedrooms: number;
  bathrooms: number; area: number; area_unit: string; furnished: string; parking: number; year_built: number | null;
  amenities: string[]; images: string[];
};

type Category = { name: string };
type Amenity = { id: number; name: string };
export type ListingPlanCode = 'single' | 'five' | 'ten';
export type EmployeeOwnerDetails = { owner_name: string; occupation: string; email: string; phone: string; alternate_phone: string; address: string };
type ListingPlan = { code: ListingPlanCode; name: string; property_limit: number; amount_paise: number };
type Props = { onSubmit: (payload: ListingPayload, images: File[], video: File | null, mapLocation: string, planCode: ListingPlanCode | null, ownerDetails?: EmployeeOwnerDetails) => Promise<void>; onCancel: () => void; initialForm?: Partial<ListingPayload>; initialMapLocation?: string; paymentRequired?: boolean; title?: string };

const inputClass = 'w-full rounded-lg border border-navy-200 bg-white px-4 py-3 text-sm outline-none focus:border-gold-400';
const emptyForm: ListingPayload = { title: '', description: '', listing_type: 'sale', property_type: '', price: 0, is_negotiable: false, negotiable_price: null, rent_advance_months: null, currency: 'INR', location: '', city: '', state: '', country: 'India', bedrooms: 0, bathrooms: 0, area: 0, area_unit: 'sqft', furnished: 'No', parking: 0, year_built: null, amenities: [], images: [] };

export default function PropertyListingWizard({ onSubmit, onCancel, initialForm, initialMapLocation = '', paymentRequired = !window.location.pathname.startsWith('/portal/employee'), title = 'List a property' }: Props) {
  const requiresPayment = paymentRequired;
  const employeeListing = window.location.pathname.startsWith('/portal/employee');
  const [form, setForm] = useState<ListingPayload>({ ...emptyForm, ...initialForm });
  const [categories, setCategories] = useState<Category[]>([]);
  const [amenities, setAmenities] = useState<Amenity[]>([]);
  const [plans, setPlans] = useState<ListingPlan[]>([]);
  const [remainingCredits, setRemainingCredits] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState<ListingPlanCode | null>(null);
  const [step, setStep] = useState(1);
  const [images, setImages] = useState<File[]>([]);
  const [video, setVideo] = useState<File | null>(null);
  const [mapLocation, setMapLocation] = useState(initialMapLocation);
  const [ownerDetails, setOwnerDetails] = useState<EmployeeOwnerDetails>({ owner_name: '', occupation: '', email: '', phone: '', alternate_phone: '', address: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([
      apiRequest<Category[]>('/api/property-categories?offset=0&limit=100'),
      apiRequest<Amenity[]>('/api/amenities?offset=0&limit=100'),
      apiRequest<ListingPlan[]>('/api/listing-plans'),
      apiRequest<{ remaining_properties: number }>('/api/my/listing-credits'),
    ]).then(([categoryRows, amenityRows, planRows, credits]) => { setCategories(categoryRows); setAmenities(amenityRows); setPlans(planRows); setRemainingCredits(credits.remaining_properties); }).catch(() => setError('Unable to load property categories, amenities, and listing plans.'));
  }, []);

  const update = <K extends keyof ListingPayload>(key: K, value: ListingPayload[K]) => setForm((current) => ({ ...current, [key]: value }));
  const next = () => {
    setError('');
    if (step === 1 && (form.title.trim().length < 2 || form.description.trim().length < 10 || form.property_type.trim().length < 2)) { setError('Enter a title, description of at least 10 characters, and property category.'); return; }
    if (step === 2 && (form.price <= 0 || form.currency.trim().length !== 3 || form.country.trim().length < 2 || form.city.trim().length < 2 || form.location.trim().length < 2)) { setError('Complete the price and location details before continuing.'); return; }
    if (step === 3 && (form.area <= 0 || form.furnished === '')) { setError('Enter the area and select whether the property is furnished.'); return; }
    setStep((current) => Math.min(5, current + 1));
  };
  const submit = async (event: React.FormEvent) => {
    event.preventDefault(); setError('');
    if (step !== 5) return;
    if (requiresPayment && remainingCredits === 0 && selectedPlan === null) { setError('Select a listing plan before continuing.'); return; }
    if (employeeListing && (!ownerDetails.owner_name.trim() || !ownerDetails.occupation.trim() || !ownerDetails.email.trim() || !ownerDetails.phone.trim())) { setError('Enter the property owner’s name, occupation, email, and phone number.'); return; }
    setSaving(true);
    try { await onSubmit({ ...form }, images, video, mapLocation, requiresPayment ? (remainingCredits > 0 ? null : selectedPlan) : null, employeeListing ? ownerDetails : undefined); } catch (requestError) { setError(requestError instanceof Error ? requestError.message : 'Unable to submit property'); } finally { setSaving(false); }
  };

  return <form onSubmit={submit} className="max-w-5xl rounded-2xl border border-navy-100 bg-white p-7 shadow-premium-lg">
    <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[.18em] text-gold-600">Property listing</p><h1 className="mt-2 text-3xl font-bold text-navy-800">{title}</h1><p className="mt-2 text-navy-500">Complete the details and submit for administrator review.</p></div><button type="button" onClick={onCancel} className="rounded-lg border border-navy-200 px-4 py-2 text-sm font-semibold">Cancel</button></div>
    <div className="mt-7 flex gap-2">{['Basic details', 'Price & location', 'Property details', 'Media & amenities', employeeListing ? 'Owner details' : 'Listing plan'].map((label, index) => <button type="button" key={label} onClick={() => setStep(index + 1)} className={`flex-1 rounded-lg px-2 py-2 text-xs font-semibold ${step === index + 1 ? 'bg-navy-800 text-white' : 'bg-navy-50 text-navy-500'}`}>{index + 1}. {label}</button>)}</div>
    <div className="mt-7 grid gap-5 sm:grid-cols-2">
      {step === 1 && <><Field label="Property title" value={form.title} required onChange={(value) => update('title', value)} /><Field label="Listing type" select value={form.listing_type} options={['sale', 'rent', 'lease']} onChange={(value) => update('listing_type', value as ListingPayload['listing_type'])} /><Field label="Property category" select value={form.property_type} options={categories.map((category) => category.name)} placeholder="Select category" required onChange={(value) => update('property_type', value)} /><label className="sm:col-span-2"><span className="mb-2 block text-sm font-semibold">Description</span><textarea required minLength={10} rows={7} value={form.description} onChange={(event) => update('description', event.target.value)} className={inputClass} /></label></>}
      {step === 2 && <><Field label={form.listing_type === 'rent' ? 'Rent per month' : 'Exact asking price'} type="number" value={form.price || ''} onChange={(value) => update('price', Number(value))} required /><Field label="Currency" value={form.currency} onChange={(value) => update('currency', value.toUpperCase())} /><label className="flex items-center gap-3 sm:col-span-2"><input type="checkbox" checked={form.is_negotiable} onChange={(event) => update('is_negotiable', event.target.checked)} className="h-4 w-4 accent-gold-500" /><span className="text-sm font-semibold">Price is negotiable</span></label>{form.is_negotiable && <Field label="Negotiable minimum price" type="number" value={form.negotiable_price || ''} onChange={(value) => update('negotiable_price', value ? Number(value) : null)} required />}{form.listing_type === 'rent' && <Field label="Advance rent (months)" type="number" value={form.rent_advance_months || ''} onChange={(value) => update('rent_advance_months', value ? Number(value) : null)} required />}<Field label="Country" value={form.country} onChange={(value) => update('country', value)} required /><Field label="State" value={form.state} onChange={(value) => update('state', value)} /><Field label="City" value={form.city} onChange={(value) => update('city', value)} required /><Field label="Location / address" value={form.location} onChange={(value) => update('location', value)} required /><label className="sm:col-span-2"><span className="mb-2 block text-sm font-semibold">Map location</span><input value={mapLocation} onChange={(event) => setMapLocation(event.target.value)} className={inputClass} placeholder="Google Maps URL or coordinates" /></label></>}
      {step === 3 && <><Field label="Area" type="number" value={form.area || ''} onChange={(value) => update('area', Number(value))} required /><Field label="Area unit" value={form.area_unit} onChange={(value) => update('area_unit', value)} /><Field label="Bedrooms" type="number" value={form.bedrooms} onChange={(value) => update('bedrooms', Number(value))} /><Field label="Bathrooms" type="number" value={form.bathrooms} onChange={(value) => update('bathrooms', Number(value))} /><Field label="Parking" type="number" value={form.parking} onChange={(value) => update('parking', Number(value))} /><Field label="Year built" type="number" value={form.year_built || ''} onChange={(value) => update('year_built', value ? Number(value) : null)} /><Field label="Furnished" select value={form.furnished} options={['Yes', 'No']} onChange={(value) => update('furnished', value)} /></>}
      {step === 4 && <><div className="sm:col-span-2"><span className="mb-2 block text-sm font-semibold">Amenities (select multiple)</span><div className="grid max-h-64 gap-2 overflow-y-auto rounded-lg border border-navy-200 p-3 sm:grid-cols-2">{amenities.map((amenity) => <label key={amenity.id} className="flex items-center gap-3 rounded px-2 py-2 text-sm hover:bg-navy-50"><input type="checkbox" checked={form.amenities.includes(amenity.name)} onChange={(event) => update('amenities', event.target.checked ? [...form.amenities, amenity.name] : form.amenities.filter((item) => item !== amenity.name))} className="h-4 w-4 accent-gold-500" />{amenity.name}</label>)}</div></div><label className="sm:col-span-2"><span className="mb-2 block text-sm font-semibold"><Image className="mr-2 inline" size={16} />Property images (multiple allowed)</span><input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(event) => setImages(Array.from(event.target.files || []))} className={inputClass} /></label><label className="sm:col-span-2"><span className="mb-2 block text-sm font-semibold"><Video className="mr-2 inline" size={16} />Property video (one file)</span><input type="file" accept="video/mp4,video/webm,video/quicktime" onChange={(event) => setVideo(event.target.files?.[0] || null)} className={inputClass} /></label></>}
      {step === 5 && (employeeListing ? <><div className="sm:col-span-2"><p className="text-sm text-navy-600">Add the property owner’s contact details. These are visible to employees and administrators only.</p></div><Field label="Owner full name" value={ownerDetails.owner_name} required onChange={(value) => setOwnerDetails((current) => ({ ...current, owner_name: value }))} /><Field label="Occupation" value={ownerDetails.occupation} required onChange={(value) => setOwnerDetails((current) => ({ ...current, occupation: value }))} /><Field label="Owner email" type="email" value={ownerDetails.email} required onChange={(value) => setOwnerDetails((current) => ({ ...current, email: value }))} /><Field label="Phone number" type="tel" value={ownerDetails.phone} required onChange={(value) => setOwnerDetails((current) => ({ ...current, phone: value }))} /><Field label="Alternate phone (optional)" type="tel" value={ownerDetails.alternate_phone} onChange={(value) => setOwnerDetails((current) => ({ ...current, alternate_phone: value }))} /><label className="sm:col-span-2"><span className="mb-2 block text-sm font-semibold">Owner address (optional)</span><textarea rows={3} value={ownerDetails.address} onChange={(event) => setOwnerDetails((current) => ({ ...current, address: event.target.value }))} className={inputClass} /></label></> : <div className="sm:col-span-2"><p className="text-sm text-navy-600">Each successful payment gives you listing credits. One credit is used only when a property is submitted.</p>{remainingCredits > 0 ? <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-5 text-green-800"><Check className="inline mr-2" size={18} />You have <strong>{remainingCredits}</strong> listing credit{remainingCredits === 1 ? '' : 's'} available. This property will use one credit.</div> : <div className="mt-5 grid gap-4 md:grid-cols-3">{plans.map((plan) => <button type="button" key={plan.code} onClick={() => setSelectedPlan(plan.code)} className={`rounded-xl border p-5 text-left transition ${selectedPlan === plan.code ? 'border-gold-500 bg-gold-50 ring-2 ring-gold-300' : 'border-navy-200 bg-white hover:border-gold-300'}`}><p className="font-bold text-navy-800">{plan.name}</p><p className="mt-3 text-3xl font-bold text-navy-900">₹{plan.amount_paise / 100}</p><p className="mt-1 text-sm text-navy-500">{plan.property_limit} propert{plan.property_limit === 1 ? 'y' : 'ies'}</p><p className="mt-4 text-xs font-semibold uppercase tracking-wide text-gold-700">{selectedPlan === plan.code ? 'Selected' : 'Choose plan'}</p></button>)}</div>}</div>)}
    </div>
    {error && <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
    <div className="mt-8 flex justify-between border-t border-navy-100 pt-5"><button type="button" onClick={() => step === 1 ? onCancel() : setStep((current) => current - 1)} className="rounded-lg border border-navy-200 px-5 py-3 text-sm font-semibold">{step === 1 ? 'Cancel' : 'Back'}</button>{step < 5 ? <button type="button" onClick={next} className="rounded-lg bg-navy-800 px-5 py-3 font-semibold text-white">Next step</button> : <button type="submit" disabled={saving || (paymentRequired && remainingCredits === 0 && (plans.length === 0 || selectedPlan === null))} className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-5 py-3 font-semibold text-navy-900"><Upload size={17} />{saving ? 'Processing...' : !paymentRequired ? 'Resubmit for review' : remainingCredits > 0 ? 'Submit using credit' : 'Pay and submit listing'}</button>}</div>
  </form>;
}

function Field({ label, value, onChange, type = 'text', select = false, options = [], placeholder, required = false }: { label: string; value: string | number; onChange: (value: string) => void; type?: string; select?: boolean; options?: string[]; placeholder?: string; required?: boolean }) {
  return <label className="block text-sm font-semibold">{label}{select ? <select required={required} value={value} onChange={(event) => onChange(event.target.value)} className={`${inputClass} mt-2`}><option value="">{placeholder || `Select ${label.toLowerCase()}`}</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select> : <input required={required} type={type} value={value} onChange={(event) => onChange(event.target.value)} className={`${inputClass} mt-2`} />}</label>;
}
