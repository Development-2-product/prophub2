import { motion } from 'framer-motion';
import { Target, Eye, Heart } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import StatsSection from '@/components/sections/StatsSection';
import CTASection from '@/components/sections/CTASection';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

const values = [
  { icon: Target, title: 'Our Mission', desc: 'To help every client build and protect long-term property wealth through expert advice and genuinely hands-on management.' },
  { icon: Eye, title: 'Our Vision', desc: 'To be the most trusted real estate consulting partner across every market we operate in — measured by client outcomes, not just deal count.' },
  { icon: Heart, title: 'Our Values', desc: 'Integrity, transparency, and performance. We say what we mean, report what is true, and only recommend what we would do ourselves.' },
];
const team = [
  { name: 'James Whitfield', role: 'Founder & CEO', img: 'https://images.pexels.com/photos/26150470/pexels-photo-26150470.jpeg?auto=compress&cs=tinysrgb&h=400&w=400' },
  { name: 'Sarah Lin', role: 'Head of Advisory', img: 'https://images.pexels.com/photos/5308640/pexels-photo-5308640.jpeg?auto=compress&cs=tinysrgb&h=400&w=400' },
  { name: 'Daniel Okafor', role: 'Head of Acquisitions', img: 'https://images.pexels.com/photos/28442318/pexels-photo-28442318.jpeg?auto=compress&cs=tinysrgb&h=400&w=400' },
  { name: 'Adrian Rossi', role: 'Head of Compliance', img: 'https://images.pexels.com/photos/37273005/pexels-photo-37273005.png?auto=compress&cs=tinysrgb&h=400&w=400' },
];
const milestones = [
  { year: '2006', text: 'PropHub founded in New York with a single advisory desk.' },
  { year: '2012', text: 'Expanded into property management, reaching 400 assets under management.' },
  { year: '2018', text: 'Launched the client portal and crossed ₹8,300 Cr in assets under management.' },
  { year: '2026', text: 'Now active in 22 global markets with over 1,800 properties managed.' },
];

export default function About() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="Our Story"
        title={<>Two decades of building long-term property value</>}
        subtitle="We started as a small advisory desk and grew into a full-service firm — but our principle has never changed: put the client's outcome first."
        image="https://images.pexels.com/photos/3861563/pexels-photo-3861563.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />
      <StatsSection />

      {/* Mission / Vision / Values */}
      <section className="py-24 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="h-full bg-white rounded-2xl p-8 border border-navy-100 shadow-premium hover:shadow-premium-lg transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-navy-800 text-gold-400 flex items-center justify-center mb-5">
                    <Icon size={26} />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-navy-800 mb-3">{v.title}</h3>
                  <p className="text-navy-500 leading-relaxed">{v.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-navy-50 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <img
              src="https://images.pexels.com/photos/8190827/pexels-photo-8190827.jpeg?auto=compress&cs=tinysrgb&h=750&w=1000"
              alt="PropHub office"
              className="rounded-3xl shadow-premium-lg w-full object-cover h-[480px]"
            />
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Journey"
              title={<>From a single desk to a global partner</>}
              subtitle="Every milestone has been driven by one question: what would serve our clients best? Here is how that thinking shaped our firm."
            />
            <div className="mt-10 space-y-6">
              {milestones.map((m, i) => (
                <Reveal key={m.year} delay={i * 0.1}>
                  <div className="flex gap-5">
                    <div className="shrink-0 w-16 text-right">
                      <p className="font-heading text-xl font-bold text-gold-600">{m.year}</p>
                    </div>
                    <div className="flex-1 border-l-2 border-gold-200 pl-5 pb-2">
                      <p className="text-navy-600 leading-relaxed">{m.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Leadership"
            title={<>Meet the people behind PropHub</>}
            subtitle="A senior team with cross-market experience in advisory, acquisitions, management, and compliance."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group text-center"
              >
                <div className="relative overflow-hidden rounded-2xl mb-4">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/20 transition-colors" />
                </div>
                <h3 className="font-heading font-bold text-navy-800">{member.name}</h3>
                <p className="text-sm text-gold-600">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
