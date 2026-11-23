import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { openWhatsApp } from '@/utils/whatsapp';

const contactInfo = [
  { icon: MapPin, label: 'Visit Us', value: 'Telangana, Hyderabad, 500085' },
  { icon: Phone, label: 'Call Us', value: '+91 9014908994' },
  { icon: Mail, label: 'Email Us', value: 'info@prophub.com' },
  { icon: Clock, label: 'Office Hours', value: 'Mon – Fri: 9:00am – 6:00pm' },
];
const subjects = ['General Enquiry', 'Book a Consultation', 'Property Management', 'Investment Advisory', 'Property Listing'];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    openWhatsApp([
      'Hello PropHub, I am submitting an enquiry from your website.',
      '',
      `Name: ${data.get('firstName')} ${data.get('lastName')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone')}`,
      `Subject: ${data.get('subject')}`,
      `Message: ${data.get('message')}`,
      '',
      'Please contact me shortly.',
    ].join('\n'));
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Get in Touch"
        title={<>Let's talk about your property goals</>}
        subtitle="Whether you are acquiring your first asset or managing a mature portfolio, our team is ready to help. Reach out and we will respond within one business day."
        image="https://images.pexels.com/photos/3861563/pexels-photo-3861563.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <section className="py-24 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-12">
          {/* Info */}
          <div className="lg:col-span-2 space-y-6">
            <SectionHeading
              align="left"
              eyebrow="Contact Details"
              title={<>We are here to help</>}
              subtitle="Reach us through any of the channels below — or fill out the form and we will get back to you shortly."
            />
            <div className="space-y-4 mt-8">
              {contactInfo.map((item, i) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.label} delay={i * 0.08}>
                    <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-navy-100 shadow-premium">
                      <div className="w-12 h-12 rounded-xl bg-navy-800 text-gold-400 flex items-center justify-center shrink-0">
                        <Icon size={22} />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wider text-navy-400 font-heading font-semibold">{item.label}</p>
                        <p className="text-navy-800 font-medium mt-1">{item.value}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl p-8 md:p-10 shadow-premium-lg border border-navy-100"
            >
              {sent ? (
                <div className="flex flex-col items-center justify-center text-center py-16">
                  <div className="w-20 h-20 rounded-full bg-green-50 text-green-600 flex items-center justify-center mb-5">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-navy-800 mb-2">Thank you for consulting!</h3>
                  <p className="text-navy-500 max-w-sm">Your enquiry is ready in WhatsApp. Please tap Send there, and we will contact you shortly.</p>
                </div>
              ) : (
                <>
                  <h3 className="font-heading text-2xl font-bold text-navy-800 mb-2">Send us a message</h3>
                  <p className="text-navy-500 mb-8">Fields marked with * are required.</p>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="First Name *">
                      <input required name="firstName" type="text" autoComplete="given-name" className={inputCls} placeholder="Jane" />
                    </Field>
                    <Field label="Last Name *">
                      <input required name="lastName" type="text" autoComplete="family-name" className={inputCls} placeholder="Doe" />
                    </Field>
                    <Field label="Email *">
                      <input required name="email" type="email" autoComplete="email" className={inputCls} placeholder="jane@example.com" />
                    </Field>
                    <Field label="Phone *">
                      <input required name="phone" type="tel" autoComplete="tel" pattern="[0-9+() -]{8,18}" className={inputCls} placeholder="+91 98765 43210" />
                    </Field>
                    <Field label="Subject *" full>
                      <select required name="subject" className={inputCls} defaultValue="">
                        <option value="" disabled>Select a subject...</option>
                        {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </Field>
                    <Field label="Message *" full>
                      <textarea required name="message" rows={5} className={`${inputCls} resize-none`} placeholder="Tell us about your property goals..." />
                    </Field>
                  </div>
                  <button
                    type="submit"
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gold-500 text-navy-900 font-heading font-semibold shadow-gold hover:bg-gold-400 transition-all hover:-translate-y-0.5"
                  >
                    <Send size={18} />
                    Send Message
                  </button>
                </>
              )}
            </motion.form>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="px-5 lg:px-8 pb-24">
        <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden shadow-premium-lg border border-navy-100 h-96 bg-navy-800 relative bg-grid">
          <div className="absolute inset-0 flex items-center justify-center text-center">
            <div className="glass rounded-2xl p-8 max-w-sm">
              <MapPin className="text-gold-400 mx-auto mb-3" size={32} />
              <p className="font-heading font-bold text-white text-lg">PropHub Headquarters</p>
              <p className="text-navy-100 text-sm mt-1">Telangana, Hyderabad, 500085</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const inputCls =
  'w-full px-4 py-3 rounded-xl bg-navy-50 border border-transparent focus:border-gold-400 focus:bg-white outline-none transition-colors text-navy-800 placeholder:text-navy-400';

function Field({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <label className={`block ${full ? 'sm:col-span-2' : ''}`}>
      <span className="block text-sm font-heading font-semibold text-navy-700 mb-2">{label}</span>
      {children}
    </label>
  );
}
