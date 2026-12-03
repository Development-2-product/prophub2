import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { CalendarCheck, ArrowRight, Home, MapPin, Phone, Play, Search } from 'lucide-react';
import heroVideo from '@/video2.mp4';
import { apiRequest } from '@/utils/auth';

const budgets = ['Any Budget', 'Under ₹15 Cr', '₹15 Cr - ₹30 Cr', '₹30 Cr - ₹50 Cr', 'Over ₹50 Cr'];

export default function HeroSection() {
  const navigate = useNavigate();
  const [locations, setLocations] = useState(['All Locations']);
  const [types, setTypes] = useState(['All Types']);
  const [location, setLocation] = useState('All Locations');
  const [type, setType] = useState('All Types');
  const [budget, setBudget] = useState('Any Budget');
  const [loadHeroVideo, setLoadHeroVideo] = useState(false);

  useEffect(() => {
    // Let the poster and above-the-fold content render before downloading the large video.
    const idleWindow = window as Window & { requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (idleWindow.requestIdleCallback) {
      const id = idleWindow.requestIdleCallback(() => setLoadHeroVideo(true), { timeout: 2500 });
      return () => idleWindow.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setLoadHeroVideo(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    Promise.all([
      apiRequest<StateRecord[]>('/api/states'),
      apiRequest<PropertyCategory[]>('/api/property-categories?offset=0&limit=100'),
    ]).then(([stateRows, categoryRows]) => {
      const databaseStates = stateRows.map((item) => item.name).filter(Boolean);
      setLocations(['All Locations', ...Array.from(new Set(databaseStates))]);
      setTypes(['All Types', ...categoryRows.map((category) => category.name)]);
    }).catch(() => undefined);
  }, []);

  const searchProperties = (event: React.FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (location !== 'All Locations') params.set('location', location);
    if (type !== 'All Types') params.set('type', type);
    if (budget !== 'Any Budget') params.set('budget', budget);
    navigate(`/properties${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster="https://images.pexels.com/photos/14840824/pexels-photo-14840824.jpeg?auto=compress&cs=tinysrgb&h=1080&w=1920"
      >
        {loadHeroVideo && <source src={heroVideo} type="video/mp4" />}
      </video>

      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/80 via-navy-900/35 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/15 via-transparent to-navy-950/60" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 pt-32 pb-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-gold-300 text-xs font-heading font-semibold uppercase tracking-[0.18em] mb-6">
            <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
            Trusted Across 22 Global Markets
          </span>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-bold text-white leading-[1.1]">
            Your Trusted Real Estate Consulting &amp;{' '}
            <span className="text-gradient-gold">Property Management</span> Partner
          </h1>

          <p className="mt-6 text-lg lg:text-xl text-navy-100 leading-relaxed max-w-2xl">
            From Acquisition to Asset Management — We Build Long-Term Property Value.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-gold-500 text-navy-900 font-heading font-semibold shadow-gold hover:bg-gold-400 transition-all hover:-translate-y-0.5"
            >
              <CalendarCheck size={20} />
              Book Free Consultation
            </Link>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white/10 text-white font-heading font-semibold glass hover:bg-white/20 transition-all"
            >
              Explore Services
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-7 py-4 rounded-xl border-2 border-white/30 text-white font-heading font-semibold hover:bg-white/10 transition-all"
            >
              <Phone size={20} />
              Contact Us
            </Link>
          </div>

          <form onSubmit={searchProperties} className="mt-8 max-w-3xl rounded-2xl bg-white p-3 shadow-premium-lg sm:flex sm:items-center sm:gap-2">
            <FilterSelect icon={<MapPin size={17} />} value={location} onChange={setLocation} options={locations} />
            <FilterSelect icon={<Home size={17} />} value={type} onChange={setType} options={types} />
            <FilterSelect icon={<span className="text-sm font-bold">₹</span>} value={budget} onChange={setBudget} options={budgets} />
            <button type="submit" className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-5 py-3.5 font-heading font-semibold text-navy-900 transition-colors hover:bg-gold-400 sm:mt-0 sm:w-auto">
              <Search size={18} /> Search
            </button>
          </form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-12 flex items-center gap-6 text-white/80"
          >
            <div className="flex -space-x-3">
              {[26150470, 28442318, 5308640].map((id) => (
                <img key={id} src={`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&h=80&w=80`} alt="Client" className="w-11 h-11 rounded-full border-2 border-white/60 object-cover" />
              ))}
            </div>
            <div className="text-sm">
              <p className="text-white font-semibold">1,800+ property owners</p>
              <p className="text-navy-200">trust PropHub with their portfolio</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-white/70"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex justify-center pt-2">
            <div className="w-1 h-2 rounded-full bg-gold-400" />
          </div>
        </motion.div>
      </div>

      <button
        className="absolute right-6 bottom-8 z-10 w-12 h-12 rounded-full glass text-white flex items-center justify-center hover:bg-gold-500 hover:text-navy-900 transition-colors"
        aria-label="Play video"
      >
        <Play size={18} className="ml-0.5" />
      </button>
    </section>
  );
}

function FilterSelect({ icon, value, onChange, options }: { icon: React.ReactNode; value: string; onChange: (value: string) => void; options: string[] }) {
  return <label className="relative block min-w-0 flex-1"><span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gold-600">{icon}</span><select value={value} onChange={(event) => onChange(event.target.value)} className="w-full appearance-none rounded-xl border border-navy-100 bg-navy-50 py-3.5 pl-10 pr-8 text-sm font-semibold text-navy-800 outline-none focus:border-gold-400"><option value={value}>{value}</option>{options.filter((option) => option !== value).map((option) => <option key={option} value={option}>{option}</option>)}</select><span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-navy-400">▾</span></label>;
}

interface StateRecord { id: number; name: string; code: string | null }
interface PropertyCategory { name: string }
