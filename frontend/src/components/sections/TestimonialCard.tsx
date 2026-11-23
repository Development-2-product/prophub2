import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import type { Testimonial } from '@/data/testimonials';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="bg-white rounded-2xl p-8 md:p-10 shadow-premium border border-navy-100 relative h-full flex flex-col"
    >
      <Quote className="absolute top-6 right-6 text-gold-200" size={48} />
      <div className="flex gap-1 mb-5">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={18} className="text-gold-500 fill-gold-500" />
        ))}
      </div>
      <p className="text-navy-700 leading-relaxed text-base md:text-lg flex-1 relative z-10">
        “{testimonial.quote}”
      </p>
      <div className="flex items-center gap-4 mt-8 pt-6 border-t border-navy-100">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-14 h-14 rounded-full object-cover ring-2 ring-gold-200"
        />
        <div>
          <p className="font-heading font-bold text-navy-800">{testimonial.name}</p>
          <p className="text-sm text-navy-500">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
}
