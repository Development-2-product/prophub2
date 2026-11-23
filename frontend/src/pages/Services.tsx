import { CheckCircle2 } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import ServiceCard from '@/components/sections/ServiceCard';
import CTASection from '@/components/sections/CTASection';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { services } from '@/data/services';

export default function Services() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Our Services"
        title={<>Everything your portfolio needs, under one roof</>}
        subtitle="Acquisition, management, advisory, legal, and performance — PropHub covers every discipline so you never need to coordinate multiple providers again."
        image="https://images.pexels.com/photos/36733315/pexels-photo-36733315.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <section className="py-24 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Detailed services */}
      <section className="py-24 bg-navy-50 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-20">
          {services.slice(0, 4).map((service, i) => {
            const Icon = service.icon;
            const reversed = i % 2 === 1;
            return (
              <Reveal key={service.id}>
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${reversed ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                  <div className="flex flex-col items-center justify-center bg-navy-800 rounded-3xl p-12 text-center min-h-[320px]">
                    <div className="w-20 h-20 rounded-2xl bg-gold-500 text-navy-900 flex items-center justify-center mb-5">
                      <Icon size={40} />
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-white">{service.title}</h3>
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-navy-800 mb-4">{service.title}</h3>
                    <p className="text-navy-600 leading-relaxed mb-6">{service.description}</p>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-navy-700">
                          <CheckCircle2 size={18} className="text-gold-600 shrink-0" />
                          <span className="text-sm">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="py-24 px-5 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeading
            eyebrow="How We Engage"
            title={<>Flexible engagement, fixed-fee transparency</>}
            subtitle="Choose a single service or let us manage the full lifecycle. Every engagement is backed by a clear scope and a fixed fee — no surprises."
          />
        </div>
      </section>

      <CTASection />
    </>
  );
}
