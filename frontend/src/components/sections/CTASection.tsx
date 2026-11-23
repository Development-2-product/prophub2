import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
}

export default function CTASection({
  title = 'Ready to Build Long-Term Property Value?',
  subtitle = 'Book a free consultation with our advisory team and discover how PropHub can help you acquire, manage, and grow your property portfolio with confidence.',
}: CTASectionProps) {
  return (
    <section className="py-24 px-5 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-navy-800 px-8 py-16 md:p-16 text-center bg-grid"
        >
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gold-500/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-gold-500/10 blur-3xl" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full glass text-gold-300 text-xs font-heading font-semibold uppercase tracking-[0.18em] mb-5">
              Get Started Today
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white leading-tight">{title}</h2>
            <p className="mt-5 text-navy-100 text-lg leading-relaxed">{subtitle}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-gold-500 text-navy-900 font-heading font-semibold shadow-gold hover:bg-gold-400 transition-all hover:-translate-y-0.5"
              >
                Book Free Consultation
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 px-7 py-4 rounded-xl border-2 border-white/25 text-white font-heading font-semibold hover:bg-white/10 transition-all"
              >
                <Phone size={20} />
                Talk to an Advisor
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
