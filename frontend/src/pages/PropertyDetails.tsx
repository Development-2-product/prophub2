import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Building2,
  CalendarDays,
  Car,
  Check,
  FileKey,
  Heart,
  MapPin,
  Maximize,
  Phone,
  Share2,
} from 'lucide-react';
import PropertyCard from '@/components/sections/PropertyCard';
import type { Property } from '@/data/properties';
import { createWhatsAppUrl } from '@/utils/whatsapp';
import { apiRequest, getMediaUrl, getToken } from '@/utils/auth';

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setActiveImage(0);
    setSaved(false);
    setLoading(true);
    apiRequest<ApiProperty>(`/api/properties/${id}`)
      .then((item) => setProperty(toProperty(item)))
      .catch(() => setProperty(null))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (!id || !getToken()) return;
    apiRequest<number[]>('/api/wishlist/ids').then((ids) => setSaved(ids.includes(Number(id)))).catch(() => undefined);
  }, [id]);

  const toggleSaved = async () => {
    if (!property) return;
    if (!getToken()) { navigate('/portal'); return; }
    if (saved) {
      await apiRequest<void>(`/api/wishlist/${property.id}`, { method: 'DELETE' });
      setSaved(false);
    } else {
      await apiRequest(`/api/wishlist/${property.id}`, { method: 'POST' });
      setSaved(true);
    }
  };

  if (loading) return <main className="min-h-screen bg-navy-50 px-5 pt-40 text-center text-navy-500">Loading property…</main>;

  if (!property) {
    return (
      <main className="min-h-screen bg-navy-50 px-5 pt-40 pb-24 text-center">
        <Building2 className="mx-auto text-gold-600" size={48} />
        <h1 className="mt-5 text-3xl font-bold text-navy-800">Property not found</h1>
        <p className="mt-3 text-navy-500">This listing may have been removed or the address is incorrect.</p>
        <Link to="/properties" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-navy-800 px-6 py-3 font-heading font-semibold text-white">
          <ArrowLeft size={18} /> Back to properties
        </Link>
      </main>
    );
  }

  const related: Property[] = [];
  const mapUrl = getMapEmbedUrl(property.mapLocation, property.location);
  const enquiryUrl = createWhatsAppUrl(`Hello PropHub, I am interested in ${property.title} (${property.price}) in ${property.location}. Please share availability and complete details.`);

  return (
    <main className="bg-white pb-24">
      <section className="bg-navy-950 px-5 pb-10 pt-28 text-white lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Link to="/properties" className="inline-flex items-center gap-2 text-sm text-navy-200 transition-colors hover:text-gold-300">
            <ArrowLeft size={17} /> All properties
          </Link>
          <div className="mt-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <div className="mb-3 flex flex-wrap gap-2">
                {property.tags.map((tag) => <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-gold-300">{tag}</span>)}
              </div>
              <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">{property.title}</h1>
              <p className="mt-3 flex items-center gap-2 text-navy-200"><MapPin size={18} className="text-gold-400" />{property.location}</p>
            </div>
            <p className="text-3xl font-bold text-gold-400 lg:text-4xl">{property.price}</p>
          </div>
        </div>
      </section>

      <section className="px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-3 lg:grid-cols-[1fr_280px]">
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-navy-100 lg:aspect-auto lg:min-h-[540px]">
            <img src={property.gallery[activeImage]} alt={`${property.title} view ${activeImage + 1}`} className="h-full w-full object-cover" />
            <span className="absolute bottom-4 right-4 rounded-md bg-navy-950/75 px-3 py-1.5 text-sm text-white backdrop-blur-sm">{activeImage + 1} / {property.gallery.length}</span>
          </div>
          <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
            {property.gallery.map((image, index) => (
              <button key={image} onClick={() => setActiveImage(index)} className={`aspect-[4/3] overflow-hidden rounded-lg border-2 transition-colors lg:aspect-auto ${activeImage === index ? 'border-gold-500' : 'border-transparent'}`} aria-label={`Show property image ${index + 1}`}>
                <img src={image} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-10 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-navy-100 bg-navy-100 sm:grid-cols-3 lg:grid-cols-6">
              <Fact icon={<BedDouble />} value={property.bedrooms ? String(property.bedrooms) : 'Open plan'} label={property.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'} />
              <Fact icon={<Bath />} value={String(property.bathrooms)} label="Bathrooms" />
              <Fact icon={<Maximize />} value={property.area.toLocaleString('en-IN')} label="Sq. ft." />
              <Fact icon={<Car />} value={String(property.parking)} label="Parking" />
              <Fact icon={<CalendarDays />} value={String(property.yearBuilt)} label="Built" />
              <Fact icon={<FileKey />} value={property.tenure} label="Tenure" />
            </div>

            <div className="mt-12">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Property overview</p>
              <h2 className="mt-2 text-3xl font-bold text-navy-800">Designed for exceptional living</h2>
              <p className="mt-5 leading-8 text-navy-600">{property.description}</p>
              <p className="mt-4 leading-8 text-navy-600">Thoughtfully planned spaces, quality finishes, and a carefully selected location make this a compelling opportunity for both end users and long-term investors. Our advisory team can provide the complete due-diligence pack, operating projections, and acquisition guidance.</p>
            </div>

            <div className="mt-12">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Video tour</p>
              <h2 className="mt-2 text-3xl font-bold text-navy-800">Explore the property</h2>
              <video className="mt-6 aspect-video w-full rounded-lg bg-navy-950 object-cover" controls playsInline preload="metadata" poster={property.gallery[0]}>
                <source src={property.video} type="video/mp4" />
                Your browser does not support embedded video.
              </video>
            </div>

            <div className="mt-12">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Features</p>
              <h2 className="mt-2 text-3xl font-bold text-navy-800">Amenities and inclusions</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {property.amenities.map((amenity) => <div key={amenity} className="flex items-center gap-3 text-navy-700"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-50 text-gold-700"><Check size={15} /></span>{amenity}</div>)}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-lg border border-navy-100 bg-white p-7 shadow-premium-lg">
              <p className="text-sm text-navy-500">Interested in this property?</p>
              <h2 className="mt-1 text-2xl font-bold text-navy-800">Speak with an advisor</h2>
              <p className="mt-3 text-sm leading-6 text-navy-500">Request availability, financial details, viewing times, and the complete brochure.</p>
              <a href={enquiryUrl} target="_blank" rel="noreferrer" className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-gold-500 px-5 py-3.5 font-heading font-semibold text-navy-950 transition-colors hover:bg-gold-400"><ArrowRight size={18} /> Request details</a>
              <a href="tel:+919014908994" className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border-2 border-navy-200 px-5 py-3 font-heading font-semibold text-navy-800 transition-colors hover:bg-navy-50"><Phone size={18} /> CALL</a>
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-navy-100 pt-5">
                <button onClick={() => { void toggleSaved(); }} className="flex items-center justify-center gap-2 rounded-lg bg-navy-50 py-2.5 text-sm font-semibold text-navy-700"><Heart size={17} className={saved ? 'fill-gold-500 text-gold-500' : ''} />{saved ? 'Saved' : 'Save'}</button>
                <button onClick={() => navigator.clipboard?.writeText(window.location.href)} className="flex items-center justify-center gap-2 rounded-lg bg-navy-50 py-2.5 text-sm font-semibold text-navy-700"><Share2 size={17} />Share</button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mt-10 bg-navy-50 px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Location</p>
          <h2 className="mt-2 text-3xl font-bold text-navy-800">Around {property.location}</h2>
          <p className="mt-4 max-w-3xl leading-7 text-navy-600">{property.neighborhood}</p>
          <iframe title={`Map of ${property.location}`} src={mapUrl} className="mt-8 h-96 w-full rounded-lg border-0 shadow-premium" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>

      {related.length > 0 && <section className="px-5 py-20 lg:px-8"><div className="mx-auto max-w-7xl"><h2 className="text-3xl font-bold text-navy-800">Similar properties</h2><div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{related.map((item, index) => <PropertyCard key={item.id} property={item} index={index} />)}</div></div></section>}
    </main>
  );
}

function getMapEmbedUrl(mapLocation: string | undefined, fallbackLocation: string) {
  if (mapLocation?.includes('/embed')) return mapLocation;
  let query = mapLocation || fallbackLocation;
  if (mapLocation?.startsWith('http')) {
    try { query = new URL(mapLocation).searchParams.get('q') || mapLocation; } catch { /* use the saved value */ }
  }
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

function Fact({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return <div className="bg-white p-4 text-center"><span className="mx-auto flex w-fit text-gold-600">{icon}</span><p className="mt-2 break-words text-sm font-bold text-navy-800">{value}</p><p className="mt-1 text-xs text-navy-500">{label}</p></div>;
}

interface ApiProperty {
  id: number; title: string; description: string; listing_type: string; property_type: Property['type']; price: number; currency: string;
  location: string; city: string; state?: string; country: string; bedrooms: number; bathrooms: number; area: number; parking: number;
  year_built?: number; amenities: string[]; images: string[]; video_path?: string; map_location?: string; status: string;
}

function toProperty(item: ApiProperty): Property {
  const image = getMediaUrl(item.images[0] || 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&h=650&w=940');
  return {
    id: item.id, title: item.title, price: `${item.currency} ${item.price.toLocaleString('en-IN')}${item.listing_type === 'rent' ? ' / month' : ''}`, priceValue: item.price, location: item.location, state: item.state,
    type: item.property_type, bedrooms: item.bedrooms, bathrooms: item.bathrooms, area: item.area, image, tags: [item.listing_type, 'Verified'],
    description: item.description, gallery: item.images.length ? item.images.map(getMediaUrl) : [image], video: item.video_path ? getMediaUrl(item.video_path) : '', amenities: item.amenities, yearBuilt: item.year_built ?? 0,
    parking: item.parking, tenure: item.listing_type, status: item.status, neighborhood: `${item.city}, ${item.state || item.country}`, mapLocation: item.map_location,
  };
}
