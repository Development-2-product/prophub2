import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { BedDouble, Bath, Maximize, MapPin, ArrowUpRight, Heart } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Property } from '@/data/properties';
import { apiRequest, getToken } from '@/utils/auth';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export default function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const [liked, setLiked] = useState(false);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!getToken()) return;
    apiRequest<number[]>('/api/wishlist/ids').then((ids) => setLiked(ids.includes(Number(property.id)))).catch(() => undefined);
  }, [property.id]);

  const toggleWishlist = async () => {
    if (!getToken()) { navigate('/portal'); return; }
    setSaving(true);
    try {
      if (liked) {
        await apiRequest<void>(`/api/wishlist/${property.id}`, { method: 'DELETE' });
        setLiked(false);
      } else {
        await apiRequest(`/api/wishlist/${property.id}`, { method: 'POST' });
        setLiked(true);
      }
    } finally { setSaving(false); }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -8 }}
      className="group bg-white rounded-2xl overflow-hidden border border-navy-100 shadow-premium hover:shadow-premium-lg transition-shadow"
    >
      <div className="relative h-60 overflow-hidden">
        <Link to={`/properties/${property.id}`} aria-label={`View ${property.title}`}>
          <img
            src={property.image}
            alt={property.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </Link>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />
        <div className="pointer-events-none absolute top-4 left-4 flex flex-wrap gap-2">
          {property.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-[11px] font-heading font-semibold bg-white/90 text-navy-800 backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>
        <button
          onClick={toggleWishlist}
          disabled={saving}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors disabled:opacity-60"
          aria-label={liked ? 'Remove property from wishlist' : 'Add property to wishlist'}
          title={getToken() ? (liked ? 'Remove from wishlist' : 'Add to wishlist') : 'Login to save this property'}
        >
          <Heart size={16} className={liked ? 'text-gold-500 fill-gold-500' : 'text-navy-700'} />
        </button>
        <div className="pointer-events-none absolute bottom-4 left-4 text-white">
          <p className="text-xs font-heading uppercase tracking-wider text-gold-300">{property.type}</p>
          <p className="font-heading text-2xl font-bold">{property.price}</p>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-1.5 text-navy-500 text-sm mb-2">
          <MapPin size={15} className="text-gold-600" />
          {property.location}
        </div>
        <Link to={`/properties/${property.id}`}>
          <h3 className="font-heading text-lg font-bold text-navy-800 mb-4 group-hover:text-gold-600 transition-colors">
            {property.title}
          </h3>
        </Link>

        <div className="flex items-center justify-between pt-4 border-t border-navy-100">
          <div className="flex items-center gap-4 text-sm text-navy-600">
            {property.bedrooms > 0 && (
              <span className="flex items-center gap-1.5">
                <BedDouble size={17} className="text-navy-400" /> {property.bedrooms}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Bath size={17} className="text-navy-400" /> {property.bathrooms}
            </span>
            <span className="flex items-center gap-1.5">
              <Maximize size={17} className="text-navy-400" /> {property.area.toLocaleString()} sqft
            </span>
          </div>
          <Link
            to={`/properties/${property.id}`}
            aria-label={`View details for ${property.title}`}
            className="w-9 h-9 rounded-lg bg-navy-50 text-navy-700 flex items-center justify-center hover:bg-gold-500 hover:text-navy-900 transition-colors"
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
