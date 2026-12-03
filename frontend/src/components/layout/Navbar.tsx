import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Building2, UserCircle, LogOut } from 'lucide-react';
import { apiRequest, clearToken, getToken, type AuthUser } from '@/utils/auth';

const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'About', to: '/about' },
  { name: 'Services', to: '/services' },
  { name: 'Properties', to: '/properties' },
  { name: 'Management', to: '/property-management' },
  { name: 'Investors', to: '/investors' },
  { name: 'Blog', to: '/blog' },
  { name: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const lightHeader = scrolled || location.pathname === '/profile';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!getToken()) { setUser(null); return; }
    apiRequest<AuthUser>('/api/auth/me').then(setUser).catch(() => { clearToken(); setUser(null); });
  }, [location.pathname]);

  const portalPath = user?.role === 'admin' ? '/portal/admin' : user?.role === 'employee' ? '/portal/employee' : '/portal/dashboard';
  const canAccessPortal = user?.role === 'admin' || user?.role === 'owner' || user?.role === 'employee';
  const canListProperty = user?.role === 'user' || user?.role === 'owner' || user?.role === 'employee';
  const signOut = () => { clearToken(); setUser(null); setProfileOpen(false); };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        lightHeader ? 'glass-light shadow-premium py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-navy-800 text-gold-400 shadow-premium">
            <Building2 size={22} />
          </span>
          <span className="font-heading text-2xl font-bold tracking-tight">
            <span className={lightHeader ? 'text-navy-800' : 'text-white'}>Prop</span>
            <span className="text-gold-500">Hub</span>
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-heading font-medium transition-colors rounded-lg ${
                    isActive
                        ? lightHeader
                        ? 'text-gold-600'
                        : 'text-gold-300'
                      : lightHeader
                        ? 'text-navy-700 hover:text-navy-900'
                        : 'text-white/90 hover:text-white'
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          {!user ? <>
            <Link to="/portal?redirect=%2Fportal%2Fdashboard%3Faction%3Dlist" className={`px-4 py-2 text-sm font-heading font-semibold transition-colors ${lightHeader ? 'text-navy-700 hover:text-gold-600' : 'text-white/90 hover:text-white'}`}>List your property</Link>
            <Link to="/portal" className={`px-4 py-2 text-sm font-heading font-semibold transition-colors ${lightHeader ? 'text-navy-700 hover:text-gold-600' : 'text-white/90 hover:text-white'}`}>Login</Link>
            <Link to="/register" className="px-5 py-2.5 rounded-xl bg-gold-500 text-navy-900 font-heading font-semibold text-sm hover:bg-gold-400 transition-colors shadow-gold">Register</Link>
          </> : user ? <div className="relative">
            <div className="flex items-center gap-3">
              {canListProperty && <Link to={user.role === 'employee' ? '/portal/employee?action=list' : '/portal/dashboard?action=list'} className={`px-4 py-2 text-sm font-heading font-semibold transition-colors ${lightHeader ? 'text-navy-700 hover:text-gold-600' : 'text-white/90 hover:text-white'}`}>List your property</Link>}
              <button type="button" aria-label="Open profile" onClick={() => setProfileOpen((open) => !open)} className={`flex items-center justify-center rounded-full transition-colors ${lightHeader ? 'text-navy-800 hover:text-gold-600' : 'text-white hover:text-gold-300'}`}><UserCircle size={30} /></button>
            </div>
            {profileOpen && <div className="absolute right-0 mt-3 w-64 rounded-2xl bg-white p-4 shadow-premium-lg border border-navy-100">
              <p className="truncate text-sm font-semibold text-navy-800">{user.email}</p><p className="mt-1 text-xs capitalize text-navy-500">{user.role} account</p>
              <Link to="/profile" className="mt-4 block rounded-lg border border-navy-200 px-3 py-2 text-center text-sm font-semibold text-navy-700">View profile</Link>
              {canAccessPortal && <Link to={portalPath} className="mt-2 block rounded-lg bg-gold-500 px-3 py-2 text-center text-sm font-semibold text-navy-900">Open portal</Link>}
              <button type="button" onClick={signOut} className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm text-navy-600 hover:bg-navy-50"><LogOut size={15} /> Sign out</button>
            </div>}
          </div> : null}
        </div>

        <button
          className="lg:hidden p-2 rounded-lg"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {lightHeader ? (
            mobileOpen ? (
              <X className="text-navy-800" />
            ) : (
              <Menu className="text-navy-800" />
            )
          ) : (
            <span className="text-white">{mobileOpen ? <X /> : <Menu />}</span>
          )}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-white border-t border-navy-100"
          >
            <ul className="px-5 py-4 space-y-1">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-lg font-heading font-medium transition-colors ${
                        isActive ? 'bg-navy-50 text-gold-600' : 'text-navy-700 hover:bg-navy-50'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
              <li className="pt-2">{user ? <Link to="/profile" className="flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-4 py-3 text-navy-900 font-heading font-semibold"><UserCircle size={19} /> Profile</Link> : <div className="grid grid-cols-2 gap-2"><Link to="/portal" className="rounded-lg border border-navy-200 px-4 py-3 text-center font-heading font-semibold text-navy-700">Login</Link><Link to="/register" className="rounded-lg bg-gold-500 px-4 py-3 text-center font-heading font-semibold text-navy-900">Register</Link></div>}</li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
