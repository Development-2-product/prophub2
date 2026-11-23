import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, MapPin, Home, IndianRupee, X } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import PropertyCard from '@/components/sections/PropertyCard';
import CTASection from '@/components/sections/CTASection';
import { properties } from '@/data/properties';
import type { Property } from '@/data/properties';
import { apiRequest, getMediaUrl } from '@/utils/auth';

const budgets = ['Any Budget', 'Under ₹15 Cr', '₹15 Cr - ₹30 Cr', '₹30 Cr - ₹50 Cr', 'Over ₹50 Cr'];

export default function Properties() {
  const [searchParams] = useSearchParams();
  const [records, setRecords] = useState<Property[]>(properties);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [location, setLocation] = useState(searchParams.get('location') || 'All Locations');
  const [type, setType] = useState(searchParams.get('type') || 'All Types');
  const [budget, setBudget] = useState(searchParams.get('budget') || 'Any Budget');
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [locationOptions, setLocationOptions] = useState<string[]>([]);
  const [typeOptions, setTypeOptions] = useState<string[]>([]);

  useEffect(() => {
    // Load a bounded page; the UI can request the next page on scroll later without large responses.
    Promise.all([
      apiRequest<ApiProperty[]>('/api/properties?offset=0&limit=24'),
      apiRequest<StateRecord[]>('/api/states'),
      apiRequest<PropertyCategory[]>('/api/property-categories?offset=0&limit=100'),
    ])
      .then(([items, stateRows, categoryRows]) => {
        setRecords(items.map(toProperty));
        setLocationOptions(Array.from(new Set(stateRows.map((item) => item.name).filter(Boolean))));
        setTypeOptions(categoryRows.map((category) => category.name));
      })
      .catch(() => setLoadError('Properties are temporarily unavailable.'))
      .finally(() => setLoading(false));
  }, []);

  const fallbackLocations = Array.from(new Set(records.map((property) => property.state).filter(Boolean) as string[]));
  const availableLocations = ['All Locations', ...Array.from(new Set([...locationOptions, ...fallbackLocations]))];
  const availableTypes = ['All Types', ...Array.from(new Set([...typeOptions, ...records.map((property) => property.type)]))];

  const filtered = useMemo(() => {
    return records.filter((p) => {
      if (location !== 'All Locations' && p.location !== location && p.state !== location && !p.neighborhood.startsWith(`${location},`)) return false;
      if (type !== 'All Types' && p.type !== type) return false;
      if (budget === 'Under ₹15 Cr' && p.priceValue >= 150000000) return false;
      if (budget === '₹15 Cr - ₹30 Cr' && (p.priceValue < 150000000 || p.priceValue >= 300000000)) return false;
      if (budget === '₹30 Cr - ₹50 Cr' && (p.priceValue < 300000000 || p.priceValue >= 500000000)) return false;
      if (budget === 'Over ₹50 Cr' && p.priceValue < 500000000) return false;
      if (query && !p.title.toLowerCase().includes(query.toLowerCase()) && !p.location.toLowerCase().includes(query.toLowerCase()) && !(p.state || '').toLowerCase().includes(query.toLowerCase()) && !p.neighborhood.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [records, location, type, budget, query]);

  const activeCount = [location !== 'All Locations', type !== 'All Types', budget !== 'Any Budget', query !== ''].filter(Boolean).length;
  const reset = () => { setLocation('All Locations'); setType('All Types'); setBudget('Any Budget'); setQuery(''); };

  return (
    <>
      <PageHero
        crumb="Properties"
        eyebrow="Browse Listings"
        title={<>Find your next property investment</>}
        subtitle="Explore our curated portfolio of residential and commercial assets across global markets. Filter by location, type, and budget to find the right fit."
        image="https://images.pexels.com/photos/4449213/pexels-photo-4449213.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <section className="py-16 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Search + filter bar */}
          <div className="bg-white rounded-2xl shadow-premium p-5 mb-10 border border-navy-100">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" size={20} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by title or location..."
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-navy-50 border border-transparent focus:border-gold-400 focus:bg-white outline-none transition-colors text-navy-800 placeholder:text-navy-400"
                />
              </div>
              <button
                onClick={() => setShowFilters((s) => !s)}
                className="lg:hidden flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-navy-800 text-white font-heading font-semibold"
              >
                <SlidersHorizontal size={18} />
                Filters {activeCount > 0 && <span className="px-2 py-0.5 rounded-full bg-gold-500 text-navy-900 text-xs">{activeCount}</span>}
              </button>
              <div className={`${showFilters ? 'flex' : 'hidden'} lg:flex flex-col sm:flex-row gap-4`}>
                <Select icon={<MapPin size={16} />} value={location} onChange={setLocation} options={availableLocations} />
                <Select icon={<Home size={16} />} value={type} onChange={setType} options={availableTypes} />
                <Select icon={<IndianRupee size={16} />} value={budget} onChange={setBudget} options={budgets} />
              </div>
            </div>
            {activeCount > 0 && (
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-navy-100">
                <p className="text-sm text-navy-500">{filtered.length} {filtered.length === 1 ? 'property' : 'properties'} found</p>
                <button onClick={reset} className="flex items-center gap-1 text-sm text-gold-600 font-heading font-semibold hover:gap-2 transition-all">
                  <X size={15} /> Clear all
                </button>
              </div>
            )}
          </div>

          {loading ? (
            <div className="py-24 text-center text-navy-500">Loading verified properties…</div>
          ) : filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((property, i) => (
                <PropertyCard key={property.id} property={property} index={i} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <div className="w-20 h-20 rounded-full bg-navy-50 flex items-center justify-center mx-auto mb-5">
                <Search className="text-navy-400" size={32} />
              </div>
              <h3 className="font-heading text-xl font-bold text-navy-800 mb-2">No properties match your filters</h3>
              <p className="text-navy-500 mb-6">{loadError || 'Try widening your search or clearing the filters above.'}</p>
              <button onClick={reset} className="px-6 py-3 rounded-xl bg-navy-800 text-white font-heading font-semibold hover:bg-navy-900 transition-colors">
                Reset Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      <CTASection
        title="Can't find what you're looking for?"
        subtitle="Our acquisition team sources off-market opportunities every week. Tell us your criteria and we will find properties that match — even if they are not listed here."
      />
    </>
  );
}

interface ApiProperty {
  id: number;
  title: string;
  description: string;
  listing_type: string;
  property_type: Property['type'];
  price: number;
  currency: string;
  location: string;
  city: string;
  state?: string;
  country: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  area_unit: string;
  furnished?: string;
  parking: number;
  year_built?: number;
  amenities: string[];
  images: string[];
  video_path?: string;
  map_location?: string;
  status: string;
  owner_id: number;
}

interface StateRecord { id: number; name: string; code: string | null }
interface PropertyCategory { name: string }

function toProperty(item: ApiProperty): Property {
  const image = getMediaUrl(item.images[0] || 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&h=650&w=940');
  return {
    id: item.id, title: item.title, price: `${item.currency} ${item.price.toLocaleString('en-IN')}${item.listing_type === 'rent' ? ' / month' : ''}`, priceValue: item.price,
    location: item.location, state: item.state, type: item.property_type, bedrooms: item.bedrooms, bathrooms: item.bathrooms, area: item.area,
    image, tags: [item.listing_type, 'Verified'], description: item.description, gallery: item.images.length ? item.images.map(getMediaUrl) : [image], video: item.video_path ? getMediaUrl(item.video_path) : '',
    amenities: item.amenities, yearBuilt: item.year_built ?? 0, parking: item.parking, tenure: item.listing_type, status: item.status, mapLocation: item.map_location,
    neighborhood: `${item.city}, ${item.state || item.country}`,
  };
}

interface SelectProps {
  icon: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}

function Select({ icon, value, onChange, options }: SelectProps) {
  return (
    <div className="relative flex-1 min-w-[160px]">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-600 pointer-events-none">{icon}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none pl-10 pr-8 py-3.5 rounded-xl bg-navy-50 border border-transparent focus:border-gold-400 focus:bg-white outline-none transition-colors text-navy-800 font-medium cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-400 pointer-events-none">▾</span>
    </div>
  );
}
