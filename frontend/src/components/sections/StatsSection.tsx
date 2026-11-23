import { motion } from 'framer-motion';
import { stats } from '@/data/services';

export default function StatsSection() {
  return (
    <section className="relative -mt-20 z-20 px-5 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-navy-100 rounded-2xl overflow-hidden shadow-premium-lg"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white px-6 py-8 text-center group hover:bg-navy-800 transition-colors duration-500"
            >
              <p className="font-heading text-3xl md:text-4xl font-bold text-navy-800 group-hover:text-gold-400 transition-colors">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-navy-500 group-hover:text-navy-100 transition-colors">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
