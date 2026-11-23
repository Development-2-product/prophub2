import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '@/components/sections/PageHero';
import CTASection from '@/components/sections/CTASection';
import Reveal from '@/components/ui/Reveal';
import { blogPosts } from '@/data/blog';

const categories = ['All', 'Market Outlook', 'Property Management', 'Investment Strategy', 'Legal & Compliance'];

export default function Blog() {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = blogPosts.filter((p) => {
    if (active !== 'All' && p.category !== active) return false;
    if (query && !p.title.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <>
      <PageHero
        crumb="Blog"
        eyebrow="Insights"
        title={<>Perspectives on property, markets, and management</>}
        subtitle="Practical guides and market analysis from our advisory team — written for owners and investors who want to make better property decisions."
        image="https://images.pexels.com/photos/1181738/pexels-photo-1181738.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <section className="py-20 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-heading font-medium transition-colors ${
                    active === cat
                      ? 'bg-navy-800 text-white'
                      : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative lg:w-72">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" size={18} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-navy-50 border border-transparent focus:border-gold-400 focus:bg-white outline-none transition-colors text-navy-800 placeholder:text-navy-400"
              />
            </div>
          </div>

          {/* Featured post */}
          {active === 'All' && !query && filtered.length > 0 && (
            <Reveal>
              <article className="grid lg:grid-cols-2 gap-8 mb-16 bg-white rounded-3xl overflow-hidden shadow-premium border border-navy-100 group">
                <div className="relative h-72 lg:h-auto overflow-hidden">
                  <img
                    src={filtered[0].image}
                    alt={filtered[0].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gold-500 text-navy-900 text-xs font-heading font-semibold">
                    Featured
                  </span>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-sm text-navy-500 mb-4">
                    <span className="text-gold-600 font-heading font-semibold">{filtered[0].category}</span>
                    <span className="flex items-center gap-1"><Calendar size={14} /> {filtered[0].date}</span>
                    <span className="flex items-center gap-1"><Clock size={14} /> {filtered[0].readTime}</span>
                  </div>
                  <h2 className="font-heading text-2xl lg:text-3xl font-bold text-navy-800 leading-tight mb-4 group-hover:text-gold-600 transition-colors">
                    {filtered[0].title}
                  </h2>
                  <p className="text-navy-500 leading-relaxed mb-6">{filtered[0].excerpt}</p>
                  <Link to={`/blog/${filtered[0].id}`} className="inline-flex items-center gap-2 text-gold-600 font-heading font-semibold hover:gap-3 transition-all self-start">
                    Read Article <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
            </Reveal>
          )}

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.slice(active === 'All' && !query ? 1 : 0).map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: (i % 3) * 0.1 }}
                whileHover={{ y: -6 }}
                className="group bg-white rounded-2xl overflow-hidden border border-navy-100 shadow-premium hover:shadow-premium-lg transition-shadow"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-navy-800 text-xs font-heading font-semibold backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-navy-400 mb-3">
                    <span className="flex items-center gap-1"><Calendar size={13} /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock size={13} /> {post.readTime}</span>
                  </div>
                  <Link to={`/blog/${post.id}`}><h3 className="font-heading text-lg font-bold text-navy-800 mb-3 leading-snug group-hover:text-gold-600 transition-colors">{post.title}</h3></Link>
                  <p className="text-sm text-navy-500 leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                  <Link to={`/blog/${post.id}`} className="inline-flex items-center gap-1 text-sm font-heading font-semibold text-gold-600 hover:gap-2 transition-all">
                    Read More <ArrowRight size={15} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-navy-500">No articles match your search.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Want our insights in your inbox?"
        subtitle="Join our monthly briefing for market analysis, deal flow updates, and practical property guidance — straight from our advisory team."
      />
    </>
  );
}
