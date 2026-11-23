import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '@/data/testimonials';
import TestimonialCard from './TestimonialCard';

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;

  if (count === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-navy-200 bg-white px-6 py-12 text-center text-navy-500">
        No testimonials available yet.
      </div>
    );
  }

  const next = () => setIndex((i) => (i + 1) % count);
  const prev = () => setIndex((i) => (i - 1 + count) % count);

  return (
    <div className="relative max-w-3xl mx-auto">
      <div className="relative min-h-[340px] md:min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
          >
            <TestimonialCard testimonial={testimonials[index]} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={prev}
          className="w-11 h-11 rounded-full border-2 border-navy-200 text-navy-700 flex items-center justify-center hover:bg-navy-800 hover:border-navy-800 hover:text-white transition-colors"
          aria-label="Previous"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-gold-500' : 'w-2 bg-navy-200'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="w-11 h-11 rounded-full border-2 border-navy-200 text-navy-700 flex items-center justify-center hover:bg-navy-800 hover:border-navy-800 hover:text-white transition-colors"
          aria-label="Next"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
