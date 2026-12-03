import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { apiRequest, getGoogleLoginUrl, getGoogleStatus, getToken, login, saveToken } from '@/utils/auth';

export default function PortalLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const navigate = useNavigate();

  const postLoginPath = () => {
    const queryPath = new URLSearchParams(window.location.search).get('redirect');
    const savedPath = sessionStorage.getItem('prophub_post_login_redirect');
    const path = queryPath || savedPath;
    sessionStorage.removeItem('prophub_post_login_redirect');
    return path && path.startsWith('/') && !path.startsWith('//') ? path : null;
  };

  const continueForRole = useCallback((role: string) => {
    const redirectPath = postLoginPath();
    if (role === 'admin') {
      navigate('/portal/admin');
      return;
    }
    if (role === 'employee') {
      navigate('/portal/employee');
      return;
    }
    if (redirectPath) {
      navigate(redirectPath);
      return;
    }
    navigate('/');
  }, [navigate]);

  useEffect(() => {
    const oauthToken = new URLSearchParams(window.location.hash.replace(/^#/, '')).get('access_token');
    if (!oauthToken || getToken()) return;
    saveToken(oauthToken);
    window.history.replaceState({}, document.title, window.location.pathname);
    apiRequest<{ role: string }>('/api/auth/me').then((account) => continueForRole(account.role)).catch(() => undefined);
  }, [continueForRole]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await login(email, password);
      continueForRole(response.user.role);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to sign in');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      const status = await getGoogleStatus();
      if (!status.configured) throw new Error('Google login is not configured yet. Add the Google credentials to backend/.env and restart Uvicorn.');
      const redirectPath = new URLSearchParams(window.location.search).get('redirect');
      if (redirectPath && redirectPath.startsWith('/') && !redirectPath.startsWith('//')) sessionStorage.setItem('prophub_post_login_redirect', redirectPath);
      window.location.href = getGoogleLoginUrl();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to start Google login');
      setGoogleLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-5 py-24 bg-navy-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md"
      >
        <Link to="/" className="flex items-center justify-center gap-2.5 mb-8">
          <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-gold-500 text-navy-900">
            <Building2 size={24} />
          </span>
          <span className="font-heading text-2xl font-bold text-white">
            Prop<span className="text-gold-500">Hub</span>
          </span>
        </Link>

        <div className="bg-white rounded-3xl p-8 shadow-premium-lg">
          <div className="text-center mb-8">
            <h1 className="font-heading text-2xl font-bold text-navy-800">Portal Login</h1>
            <p className="text-navy-500 text-sm mt-2">Sign in to access your dashboard and property tools.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block">
              <span className="block text-sm font-heading font-semibold text-navy-700 mb-2">Email Address</span>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-navy-50 border border-transparent focus:border-gold-400 focus:bg-white outline-none transition-colors text-navy-800"
                />
              </div>
            </label>
            <label className="block">
              <span className="block text-sm font-heading font-semibold text-navy-700 mb-2">Password</span>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" size={18} />
                <input
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-navy-50 border border-transparent focus:border-gold-400 focus:bg-white outline-none transition-colors text-navy-800"
                />
              </div>
            </label>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-navy-600 cursor-pointer">
                <input type="checkbox" className="rounded accent-gold-500" /> Remember me
              </label>
              <a href="#" className="text-gold-600 font-heading font-semibold hover:underline">Forgot password?</a>
            </div>
            {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-navy-800 text-white font-heading font-semibold hover:bg-navy-900 transition-colors group"
            >
              {loading ? 'Please wait…' : 'Sign In'}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <button type="button" onClick={handleGoogleLogin} disabled={googleLoading} className="mt-4 flex w-full items-center justify-center gap-3 rounded-xl border border-navy-200 px-6 py-3.5 font-heading font-semibold text-navy-700 transition-colors hover:bg-navy-50 disabled:opacity-60">
            <span className="text-lg font-bold text-red-500">G</span> {googleLoading ? 'Connecting…' : 'Continue with Google'}
          </button>

          <Link to="/register" className="mt-5 block w-full text-center text-sm font-heading font-semibold text-gold-600 hover:underline">Create a user account</Link>

          {/* <div className="mt-6 flex items-center justify-center gap-2 text-xs text-navy-400">
            <ShieldCheck size={15} />
            Secure bearer-token authentication.
          </div> */}
        </div>

        <p className="text-center text-navy-200 text-sm mt-6">
          Not a client yet?{' '}
          <Link to="/contact" className="text-gold-400 font-heading font-semibold hover:underline">Get in touch</Link>
        </p>
      </motion.div>
    </section>
  );
}
