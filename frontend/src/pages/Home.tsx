import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import HeroSection from '@/components/sections/HeroSection';
import StatsSection from '@/components/sections/StatsSection';
import StepsSection from '@/components/sections/StepsSection';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import CTASection from '@/components/sections/CTASection';
import ServiceCard from '@/components/sections/ServiceCard';
import PropertyCard from '@/components/sections/PropertyCard';
import TestimonialsCarousel from '@/components/sections/TestimonialsCarousel';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import { services, quickServices } from '@/data/services';
import type { Property } from '@/data/properties';
import { apiRequest, getMediaUrl, getToken, type AuthUser } from '@/utils/auth';
import WhatsAppConsultation from '@/components/sections/WhatsAppConsultation';

export default function Home() {
  const [handpicked, setHandpicked] = useState<Property[]>([]);
  const [newArrivals, setNewArrivals] = useState<Property[]>([]);
  const [account, setAccount] = useState<AuthUser | null>(null);

  useEffect(() => {
    apiRequest<ApiProperty[]>('/api/properties?offset=0&limit=8')
      .then((items) => {
        const properties = items.map(toProperty);
        setNewArrivals(properties.slice(0, 4));
        setHandpicked(properties.slice(4, 8));
      })
      .catch(() => { setHandpicked([]); setNewArrivals([]); });
  }, []);

  useEffect(() => {
    if (getToken()) apiRequest<AuthUser>('/api/auth/me').then(setAccount).catch(() => setAccount(null));
  }, []);

  const listingPath = account?.role === 'admin'
    ? '/portal/admin?action=list'
    : account?.role === 'employee'
      ? '/portal/employee?action=list'
    : account
      ? '/portal/dashboard?action=list'
      : '/portal?redirect=%2Fportal%2Fdashboard%3Faction%3Dlist';

  return (
    <>
      <HeroSection />
      <StatsSection />

      {/* Quick services */}
      <section className="py-24 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {quickServices.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.label} delay={i * 0.1}>
                <div className="group flex items-center gap-4 p-5 rounded-2xl border border-navy-100 hover:border-gold-300 hover:shadow-premium transition-all">
                  <div className="w-12 h-12 rounded-xl bg-navy-50 text-navy-800 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-navy-900 transition-colors">
                    <Icon size={22} />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-navy-800">{item.label}</p>
                    <p className="text-xs text-navy-500">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* About preview */}
      <section className="py-24 bg-navy-50 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1181738/pexels-photo-1181738.jpeg?auto=compress&cs=tinysrgb&h=750&w=1000"
                alt="PropHub team in a meeting"
                className="rounded-3xl shadow-premium-lg w-full object-cover h-[460px]"
              />
              <div className="absolute -bottom-8 -right-4 lg:-right-8 bg-white rounded-2xl shadow-premium-lg p-6 max-w-[240px]">
                <p className="font-heading text-3xl font-bold text-gold-600">20+</p>
                <p className="text-sm text-navy-600 mt-1">years of cross-market property expertise</p>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="About PropHub"
              title={<>More than an agency — your long-term property partner</>}
              subtitle="We are a full-service real estate consulting and property management firm. Our team advises on acquisition, manages the day-to-day, and actively grows your portfolio so your assets work harder for you."
            />
            <ul className="mt-8 space-y-4">
              {[
                'Dedicated advisor for every client, backed by a specialist team',
                'Transparent reporting through your own client portal',
                'Active portfolio management — not passive admin',
              ].map((item, i) => (
                <Reveal key={item} delay={i * 0.1}>
                  <li className="flex items-start gap-3 text-navy-700">
                    <CheckCircle2 className="text-gold-600 shrink-0 mt-0.5" size={22} />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
            <div className="mt-9">
              <Button to="/about" variant="outline" icon={<ArrowRight size={18} />}>
                Learn More About Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-24 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="What We Do"
            title={<>Comprehensive services for every stage of ownership</>}
            subtitle="From your first acquisition to a mature multi-asset portfolio, PropHub covers every discipline you need under one roof."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
            {services.slice(0, 6).map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button to="/services" variant="primary" icon={<ArrowRight size={18} />}>
              View All Services
            </Button>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <StepsSection />

      <PropertyShowcaseSection
        eyebrow="Featured Listings"
        title="Handpicked properties"
        subtitle="A curated selection of premium residential and commercial assets currently available through PropHub."
        properties={handpicked}
        emptyMessage="New handpicked properties will appear here after they are published."
      />

      <PropertyShowcaseSection
        eyebrow="Just Listed"
        title="New arrivals"
        subtitle="Explore the latest verified properties added to the PropHub marketplace."
        properties={newArrivals}
        emptyMessage="New arrivals will appear here after they are published."
        muted
      />

      {/* Testimonials */}
      <section className="py-24 bg-navy-50 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Client Stories"
            title={<>Trusted by investors and owners worldwide</>}
            subtitle="Real outcomes from real clients — here is what it is like to work with PropHub."
          />
          <div className="mt-14">
            <TestimonialsCarousel />
          </div>
        </div>
      </section>

      <CTASection />
      <section className="relative overflow-hidden bg-navy-900 px-5 py-24 lg:px-8">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920')" }} />
        <div className="absolute inset-0 bg-navy-950/75" />
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-2xl text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">List with PropHub</p>
            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl">Turn your property into your next opportunity</h2>
            <p className="mt-5 text-base leading-7 text-navy-100">Share your property with our team in four simple steps. Add complete details, amenities, photos, video, and location information for a professional listing.</p>
            <a href={listingPath} className="mt-8 inline-flex items-center rounded-xl bg-gold-500 px-6 py-3.5 font-heading font-semibold text-navy-900 shadow-gold transition hover:bg-gold-400">List your property</a>
          </div>
        </div>
      </section>
      <WhatsAppConsultation />
    </>
  );
}

function PropertyShowcaseSection({ eyebrow, title, subtitle, properties, emptyMessage, muted = false }: { eyebrow: string; title: string; subtitle: string; properties: Property[]; emptyMessage: string; muted?: boolean }) {
  return <section className={`px-5 py-24 lg:px-8 ${muted ? 'bg-navy-50' : ''}`}>
    <div className="mx-auto max-w-7xl">
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading align="left" eyebrow={eyebrow} title={<>{title}</>} subtitle={subtitle} />
        <Button to="/properties" variant="ghost" icon={<ArrowRight size={18} />}>See all</Button>
      </div>
      {properties.length > 0 ? <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {properties.slice(0, 4).map((property, index) => <PropertyCard key={property.id} property={property} index={index} />)}
      </div> : <div className="rounded-2xl border border-dashed border-navy-200 bg-white px-6 py-16 text-center text-navy-500">{emptyMessage}</div>}
    </div>
  </section>;
}

interface ApiProperty {
  id: number; title: string; description: string; listing_type: string; property_type: string; price: number; currency: string;
  location: string; city: string; state?: string; country: string; bedrooms: number; bathrooms: number; area: number; parking: number;
  year_built?: number; amenities: string[]; images: string[]; video_path?: string; map_location?: string; status: string;
}

function toProperty(item: ApiProperty): Property {
  const fallback = 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
  const image = getMediaUrl(item.images[0] || fallback);
  return {
    id: item.id, title: item.title, price: `${item.currency} ${item.price.toLocaleString('en-IN')}${item.listing_type === 'rent' ? ' / month' : ''}`, priceValue: item.price,
    location: item.location, state: item.state, type: item.property_type, bedrooms: item.bedrooms, bathrooms: item.bathrooms, area: item.area,
    image, tags: [item.listing_type, 'Verified'], description: item.description, gallery: item.images.length ? item.images.map(getMediaUrl) : [image], video: item.video_path ? getMediaUrl(item.video_path) : '',
    amenities: item.amenities, yearBuilt: item.year_built ?? 0, parking: item.parking, tenure: item.listing_type, status: item.status, mapLocation: item.map_location,
    neighborhood: `${item.city}, ${item.state || item.country}`,
  };
}
