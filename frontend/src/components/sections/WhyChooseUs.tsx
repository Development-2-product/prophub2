import { motion } from 'framer-motion';
import { whyChooseUs, stats } from '@/data/services';

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-navy-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-xs font-heading font-semibold uppercase tracking-[0.2em] text-gold-400 mb-3">
              Why PropHub
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold leading-tight mb-5">
              A partner that treats your portfolio like their own
            </h2>
            <p className="text-navy-100 text-lg leading-relaxed mb-10">
              We combine two decades of cross-market experience with data-driven strategy and genuinely hands-on
              management. The result: assets that perform, tenants that stay, and owners who sleep well.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {whyChooseUs.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-gold-500/15 text-gold-400 flex items-center justify-center">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-white mb-1">{item.title}</h3>
                      <p className="text-sm text-navy-200 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-5"
          >
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`rounded-2xl p-8 ${i % 2 === 0 ? 'bg-gold-500 text-navy-900' : 'glass text-white'}`}
              >
                <p className="font-heading text-4xl font-bold">{stat.value}</p>
                <p className={`mt-2 text-sm ${i % 2 === 0 ? 'text-navy-800' : 'text-navy-100'}`}>{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
