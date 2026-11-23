import { motion } from 'framer-motion';
import { CheckCircle2, Wrench, Users, CreditCard, FileBarChart, ShieldCheck } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import CTASection from '@/components/sections/CTASection';
import Button from '@/components/ui/Button';

const features = [
  { icon: Users, title: 'Tenant Sourcing & Vetting', desc: 'We find, reference, and place quality tenants — then manage the full relationship to maximise retention.' },
  { icon: CreditCard, title: 'Rent Collection', desc: 'Automated collection, chasing, and reconciliation. You get paid on time, every time, with full reporting.' },
  { icon: Wrench, title: '24/7 Maintenance', desc: 'A vetted contractor network handles repairs before you even hear about them. Emergency cover round the clock.' },
  { icon: FileBarChart, title: 'Financial Reporting', desc: 'Monthly statements, annual summaries, and a live portal showing income, expenses, and yield per unit.' },
  { icon: ShieldCheck, title: 'Compliance & Safety', desc: 'Gas, electrical, and safety checks kept current. Tenancy agreements and deposits handled to the letter.' },
  { icon: FileBarChart, title: 'Lease Renewals', desc: 'Proactive renewal management with market-rate reviews to protect your income and minimise vacancy gaps.' },
];
const included = ['Dedicated property manager', 'Online owner portal & live reporting', 'Vetted, insured contractor network', 'Annual portfolio performance review', 'Full tenancy documentation', 'Compliance and safety certificate tracking'];

export default function PropertyManagement() {
  return (
    <>
      <PageHero
        crumb="Property Management"
        eyebrow="Management"
        title={<>Hands-off management that keeps your assets performing</>}
        subtitle="We handle the day-to-day so your portfolio runs effortlessly. Tenants are happier, income is steadier, and you stay fully informed through a dedicated portal."
        image="https://images.pexels.com/photos/8190827/pexels-photo-8190827.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <section className="py-24 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Full-Service Management"
            title={<>Everything covered, nothing missed</>}
            subtitle="One team responsible for every operational detail — from the first viewing to the final exit inspection."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <Reveal key={f.title} delay={(i % 3) * 0.1}>
                  <div className="group h-full bg-white rounded-2xl p-7 border border-navy-100 shadow-premium hover:shadow-premium-lg transition-shadow">
                    <div className="w-14 h-14 rounded-xl bg-navy-50 text-navy-800 flex items-center justify-center mb-5 group-hover:bg-gold-500 group-hover:text-navy-900 transition-colors">
                      <Icon size={26} />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-navy-800 mb-2">{f.title}</h3>
                    <p className="text-sm text-navy-500 leading-relaxed">{f.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-navy-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <img
              src="https://images.pexels.com/photos/8134821/pexels-photo-8134821.jpeg?auto=compress&cs=tinysrgb&h=700&w=1000"
              alt="Managed property"
              className="rounded-3xl shadow-premium-lg w-full object-cover h-[420px]"
            />
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              light
              eyebrow="What's Included"
              title={<>A complete management package, one simple fee</>}
              subtitle="Every PropHub management engagement includes the following as standard — no hidden add-ons, no surprise invoices."
            />
            <ul className="mt-8 grid sm:grid-cols-2 gap-4">
              {included.map((item, i) => (
                <Reveal key={item} delay={i * 0.08}>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="text-gold-400 shrink-0 mt-0.5" size={22} />
                    <span className="text-navy-100 leading-relaxed">{item}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
            <div className="mt-9">
              <Button to="/contact" variant="gold">
                Get a Management Quote
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-5 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Onboarding"
            title={<>Switching to PropHub takes days, not weeks</>}
            subtitle="We make transitioning your portfolio effortless — here is what to expect."
          />
          <div className="mt-14 space-y-6">
            {[
              { n: '01', t: 'Portfolio review', d: 'We audit every unit, tenancy, and document to understand exactly what we are taking on.' },
              { n: '02', t: 'Seamless handover', d: 'We notify tenants, collect keys and access details, and migrate records into our system.' },
              { n: '03', t: 'Portal access', d: 'You receive login details for your owner portal with full financial and operational visibility from day one.' },
              { n: '04', t: 'Active management', d: 'From the first day onward we manage lettings, maintenance, and reporting — you simply check the portal.' },
            ].map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6 items-start bg-white rounded-2xl p-6 border border-navy-100 shadow-premium"
              >
                <span className="font-heading text-3xl font-bold text-gold-500 shrink-0">{step.n}</span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-navy-800">{step.t}</h3>
                  <p className="text-navy-500 leading-relaxed mt-1">{step.d}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
