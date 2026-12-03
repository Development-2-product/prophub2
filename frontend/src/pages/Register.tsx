import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, Lock, Mail, ShieldCheck } from 'lucide-react';
import { getGoogleLoginUrl, getGoogleStatus, login, register } from '@/utils/auth';

export default function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const continueHome = () => navigate('/');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    if (password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    if (password !== confirmPassword) { setError('Passwords do not match.'); return; }
    setLoading(true);
    try {
      await register(email, password);
      await login(email, password);
      continueHome();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to create account');
    } finally { setLoading(false); }
  };

  const handleGoogle = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      const status = await getGoogleStatus();
      if (!status.configured) throw new Error('Google login is not configured yet. Add the Google credentials to backend/.env and restart Uvicorn.');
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
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2.5 mb-8">
          <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-gold-500 text-navy-900"><Building2 size={24} /></span>
          <span className="font-heading text-2xl font-bold text-white">Prop<span className="text-gold-500">Hub</span></span>
        </Link>
        <div className="bg-white rounded-3xl p-8 shadow-premium-lg">
          <div className="text-center mb-8">
            <h1 className="font-heading text-2xl font-bold text-navy-800">Create your account</h1>
            <p className="text-navy-500 text-sm mt-2">Register to submit and manage property listings.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block"><span className="block text-sm font-heading font-semibold text-navy-700 mb-2">Email Address</span><div className="relative"><Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" size={18} /><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="sample.user@example.com" className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-navy-50 border border-transparent focus:border-gold-400 focus:bg-white outline-none text-navy-800" /></div></label>
            <label className="block"><span className="block text-sm font-heading font-semibold text-navy-700 mb-2">Password</span><div className="relative"><Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" size={18} /><input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-navy-50 border border-transparent focus:border-gold-400 focus:bg-white outline-none text-navy-800" /></div></label>
            <label className="block"><span className="block text-sm font-heading font-semibold text-navy-700 mb-2">Confirm Password</span><div className="relative"><Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" size={18} /><input required type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter your password" className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-navy-50 border border-transparent focus:border-gold-400 focus:bg-white outline-none text-navy-800" /></div></label>
            {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={loading} className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-navy-800 text-white font-heading font-semibold hover:bg-navy-900 disabled:opacity-60">{loading ? 'Creating account…' : 'Create account'}<ArrowRight size={18} /></button>
          </form>
          <button type="button" onClick={handleGoogle} disabled={googleLoading} className="mt-4 flex w-full items-center justify-center gap-3 rounded-xl border border-navy-200 px-6 py-3.5 font-heading font-semibold text-navy-700 hover:bg-navy-50 disabled:opacity-60"><span className="text-lg font-bold text-red-500">G</span>{googleLoading ? 'Connecting…' : 'Sign up with Google'}</button>
          <p className="mt-5 text-center text-sm text-navy-500">Already have an account? <Link to="/portal" className="font-heading font-semibold text-gold-600 hover:underline">Sign in</Link></p>
          {/* <div className="mt-6 flex items-center justify-center gap-2 text-xs text-navy-400"><ShieldCheck size={15} /> Secure bearer-token authentication.</div> */}
        </div>
      </motion.div>
    </section>
  );
}
