import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Service } from '@/data/services';

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const Icon = service.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="group relative bg-white rounded-2xl p-7 border border-navy-100 shadow-premium hover:shadow-premium-lg transition-shadow overflow-hidden"
    >
      <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-gold-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative">
        <div className="w-14 h-14 rounded-xl bg-navy-800 text-gold-400 flex items-center justify-center mb-5 group-hover:bg-gold-500 group-hover:text-navy-900 transition-colors duration-300">
          <Icon size={26} />
        </div>
        <Link to={`/services/${service.id}`}><h3 className="font-heading text-xl font-bold text-navy-800 mb-2 group-hover:text-gold-600 transition-colors">{service.title}</h3></Link>
        <p className="text-sm text-navy-500 leading-relaxed mb-5">{service.short}</p>
        <Link
          to={`/services/${service.id}`}
          className="inline-flex items-center gap-1 text-sm font-heading font-semibold text-gold-600 hover:gap-2 transition-all"
        >
          Learn More
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </motion.div>
  );
}
