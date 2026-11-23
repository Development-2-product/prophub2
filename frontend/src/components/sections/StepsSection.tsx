import { motion } from 'framer-motion';
import { steps } from '@/data/services';

export default function StepsSection() {
  return (
    <section className="py-24 bg-navy-50">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-8 lg:gap-6 relative">
          <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-gold-300 to-transparent" />
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative text-center"
              >
                <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-white text-navy-800 shadow-premium mb-6 z-10 mx-auto group hover:bg-gold-500 hover:text-navy-900 transition-colors">
                  <Icon size={32} />
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gold-500 text-navy-900 text-xs font-heading font-bold flex items-center justify-center group-hover:bg-navy-800 group-hover:text-gold-400 transition-colors">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-navy-800 mb-2">{step.title}</h3>
                <p className="text-sm text-navy-500 leading-relaxed max-w-xs mx-auto">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
