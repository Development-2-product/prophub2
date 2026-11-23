import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  image: string;
  crumb: string;
}

export default function PageHero({ eyebrow, title, subtitle, image, crumb }: PageHeroProps) {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0">
        <img src={image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-900/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/60 to-navy-900/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 text-center">
        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-2 text-sm text-navy-200 mb-5"
        >
          <Link to="/" className="hover:text-gold-400 transition-colors">Home</Link>
          <ChevronRight size={14} />
          <span className="text-gold-400">{crumb}</span>
        </motion.nav>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {eyebrow && (
            <span className="inline-block text-xs font-heading font-semibold uppercase tracking-[0.2em] text-gold-400 mb-3">
              {eyebrow}
            </span>
          )}
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight max-w-3xl mx-auto">
            {title}
          </h1>
          {subtitle && <p className="mt-5 text-lg text-navy-100 max-w-2xl mx-auto leading-relaxed">{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  );
}
