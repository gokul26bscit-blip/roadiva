import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Eye, EyeOff, KeyRound, Lock, Mail, User } from 'lucide-react';
import { RoadivaLogo } from '../components/RoadivaLogo';
import { useApp } from '../context/AppContext';

type Mode = 'login' | 'register' | 'forgot';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Assam', 'Bihar', 'Delhi', 'Gujarat', 'Haryana', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Odisha', 'Punjab', 'Rajasthan',
  'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal', 'Other State/UT',
];

export const AuthPage: React.FC = () => {
  const { login, register, resetPassword } = useApp();
  const navigate = useNavigate();

  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [state, setState] = useState('Maharashtra');
  const [vehicleType, setVehicleType] = useState('Car & Two-Wheeler');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [busy, setBusy] = useState(false);

  const switchMode = (next: Mode) => {
    setMode(next);
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode === 'login') {
      if (!password) {
        setError('Please enter your password.');
        return;
      }
      setBusy(true);
      const res = await login(email, password);
      setBusy(false);
      if (!res.ok) {
        setError(res.error || 'Login failed.');
        return;
      }
      navigate('/dashboard');
      return;
    }

    if (mode === 'register') {
      if (name.trim().length < 2) {
        setError('Please enter your full name.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Password and Confirm Password do not match.');
        return;
      }
      setBusy(true);
      const res = await register(name, email, password, state, vehicleType);
      setBusy(false);
      if (!res.ok) {
        setError(res.error || 'Registration failed.');
        return;
      }
      navigate('/dashboard');
      return;
    }

    if (mode === 'forgot') {
      if (password.length < 6) {
        setError('New password must be at least 6 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      setBusy(true);
      const res = await resetPassword(email, password);
      setBusy(false);
      if (!res.ok) {
        setError(res.error || 'Password reset failed.');
        return;
      }
      setSuccess('Password updated successfully! You can now log in with your new password.');
      setPassword('');
      setConfirmPassword('');
      setMode('login');
    }
  };

  const fillDemo = () => {
    setMode('login');
    setEmail('demo@roadiva.in');
    setPassword('Roadiva@123');
    setError('');
  };

  return (
    <div className="min-h-[calc(100vh-10rem)] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-4xl grid md:grid-cols-12 bg-white rounded-3xl shadow-xl border border-blue-100 overflow-hidden">
        {/* Left Brand Panel */}
        <div className="md:col-span-5 bg-gradient-to-br from-[#0A2458] via-[#0F3D91] to-[#2563EB] text-white p-8 flex flex-col justify-between">
          <div>
            <RoadivaLogo inverted showTagline />
            <h2 className="mt-8 text-2xl font-extrabold leading-snug">
              Track your road law mastery.
            </h2>
            <p className="mt-3 text-sm text-blue-100 leading-relaxed">
              Sign in to save important Motor Vehicles Act provisions, keep quiz history, track module completion, and personalise your Roadiva dashboard.
            </p>
            <ul className="mt-6 space-y-2.5 text-xs text-blue-100">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" /> Salted SHA-256 client-side password hashing</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" /> Works offline inside web browser & Android APK</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" /> Syncs quiz scores, progress & bookmarks locally</li>
            </ul>
          </div>

          <div className="mt-8 p-4 rounded-2xl bg-white/10 border border-white/20 text-xs">
            <p className="font-bold text-white mb-1">Demo Student Account</p>
            <p className="text-blue-100">Email: <span className="font-mono text-white">demo@roadiva.in</span></p>
            <p className="text-blue-100">Password: <span className="font-mono text-white">Roadiva@123</span></p>
            <button
              type="button"
              onClick={fillDemo}
              className="mt-3 w-full py-2 rounded-lg bg-white text-[#0F3D91] font-bold hover:bg-blue-50 transition cursor-pointer"
            >
              Auto-fill Demo Credentials
            </button>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-6 sm:p-8 md:p-10">
          {/* Tabs */}
          <div className="flex gap-1 p-1 rounded-xl bg-[#F4F7FC] mb-6">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition cursor-pointer ${
                mode === 'login' ? 'bg-white text-[#0F3D91] shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition cursor-pointer ${
                mode === 'register' ? 'bg-white text-[#0F3D91] shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Register
            </button>
            <button
              type="button"
              onClick={() => switchMode('forgot')}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition cursor-pointer ${
                mode === 'forgot' ? 'bg-white text-[#0F3D91] shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Reset Password
            </button>
          </div>

          <h1 className="text-2xl font-extrabold text-slate-900">
            {mode === 'login' && 'Sign in to Roadiva'}
            {mode === 'register' && 'Create your Roadiva account'}
            {mode === 'forgot' && 'Forgot / Reset Password'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {mode === 'login' && 'Enter your email and password to access your dashboard.'}
            {mode === 'register' && 'Join for free to unlock progress tracking and saved legal references.'}
            {mode === 'forgot' && 'Enter your registered email to set a new local password.'}
          </p>

          {error && (
            <div className="mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Priya Nair"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
                />
              </div>
            </div>

            {mode === 'register' && (
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">State / UT</label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm bg-white"
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Primary Vehicle</label>
                  <select
                    value={vehicleType}
                    onChange={(e) => setVehicleType(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm bg-white"
                  >
                    <option>Two-Wheeler</option>
                    <option>Car (LMV)</option>
                    <option>Car & Two-Wheeler</option>
                    <option>Commercial / Transport</option>
                    <option>Pedestrian / Learner</option>
                  </select>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {mode === 'forgot' ? 'New Password' : 'Password'}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                  aria-label="Toggle password visibility"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {(mode === 'register' || mode === 'forgot') && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Confirm Password</label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type={showPwd ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
                  />
                </div>
              </div>
            )}

            {mode === 'login' && (
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => switchMode('forgot')}
                  className="text-xs font-semibold text-[#0F3D91] hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full py-3 rounded-xl bg-[#0F3D91] hover:bg-[#1648A8] text-white font-bold text-sm transition shadow-md disabled:opacity-60 cursor-pointer"
            >
              {busy
                ? 'Please wait...'
                : mode === 'login'
                ? 'Login'
                : mode === 'register'
                ? 'Create Account'
                : 'Reset Password'}
            </button>
          </form>

          <p className="mt-5 text-[11px] text-slate-400 leading-relaxed text-center">
            Note: Authentication runs locally on your device using salted SHA-256 hashing so Roadiva works fully offline as a web app & Android APK.
          </p>
        </div>
      </div>
    </div>
  );
};

