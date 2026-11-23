import { Link } from 'react-router-dom';
import { Building2, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react';

const footerLinks = {
  Company: [
    { name: 'About Us', to: '/about' },
    { name: 'Our Services', to: '/services' },
    { name: 'Blog', to: '/blog' },
    { name: 'Contact', to: '/contact' },
  ],
  Services: [
    { name: 'Property Acquisition', to: '/services' },
    { name: 'Property Management', to: '/property-management' },
    { name: 'Investment Advisory', to: '/services' },
    { name: 'Asset Protection', to: '/services' },
  ],
  Resources: [
    { name: 'Browse Properties', to: '/properties' },
    { name: 'For Investors', to: '/investors' },
    { name: 'Client Portal', to: '/portal' },
    { name: 'EMI Calculator', to: '/calculators' },
  ],
};

const socials = [
  { icon: Facebook, href: '#' },
  { icon: Twitter, href: '#' },
  { icon: Linkedin, href: '#' },
  { icon: Instagram, href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-100">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-gold-500 text-navy-900">
                <Building2 size={22} />
              </span>
              <span className="font-heading text-2xl font-bold text-white">
                Prop<span className="text-gold-500">Hub</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-navy-200 max-w-sm">
              Your trusted real estate consulting and property management partner. From acquisition to asset
              management, we build long-term property value across 22 global markets.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="w-10 h-10 rounded-lg bg-navy-800 hover:bg-gold-500 hover:text-navy-900 flex items-center justify-center transition-colors"
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-heading font-semibold text-white mb-4">{heading}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.to}
                      className="text-sm text-navy-200 hover:text-gold-400 transition-colors inline-flex items-center gap-1 group"
                    >
                      <ArrowRight
                        size={14}
                        className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all"
                      />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-14 pt-10 border-t border-navy-800">
          <div className="flex items-start gap-3">
            <MapPin className="text-gold-500 shrink-0 mt-0.5" size={20} />
            <p className="text-sm text-navy-200">Telangana, Hyderabad, 500085</p>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="text-gold-500 shrink-0 mt-0.5" size={20} />
            <p className="text-sm text-navy-200">+91 9014908994</p>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="text-gold-500 shrink-0 mt-0.5" size={20} />
            <p className="text-sm text-navy-200">info@prophub.com</p>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-navy-300">© 2026 PropHub Property Consulting & Management. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-navy-300 hover:text-gold-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-navy-300 hover:text-gold-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
