import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  CheckCircle2,
  Download,
  LogIn,
  LogOut,
  RotateCcw,
  Save,
  Settings,
  Trash2,
  Trophy,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LEARNING_MODULES } from '../types';
import { LEGAL_PROVISIONS } from '../data/legalData';
import { TRAFFIC_RULES } from '../data/trafficRules';

export const ProfilePage: React.FC = () => {
  const {
    user,
    learning,
    logout,
    updateProfile,
    changePassword,
    resetProgress,
    clearQuizHistory,
    exportData,
    toggleSavedRule,
  } = useApp();

  const [name, setName] = useState(user?.name || '');
  const [state, setState] = useState(user?.state || 'Maharashtra');
  const [vehicleType, setVehicleType] = useState(user?.vehicleType || 'Car & Two-Wheeler');
  const [bio, setBio] = useState(user?.bio || '');
  const [savedMsg, setSavedMsg] = useState('');

  const [curPwd, setCurPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [pwdMsg, setPwdMsg] = useState('');

  const completionPct = Math.round((learning.completedModules.length / LEARNING_MODULES.length) * 100);

  const savedItems = [
    ...LEGAL_PROVISIONS.filter((p) => learning.savedRuleIds.includes(p.id)).map((p) => ({
      id: p.id,
      title: `${p.section}: ${p.title}`,
      sub: p.summary,
      route: '/reference',
    })),
    ...TRAFFIC_RULES.filter((r) => learning.savedRuleIds.includes(r.id)).map((r) => ({
      id: r.id,
      title: r.title,
      sub: r.summary,
      route: '/traffic-rules',
    })),
  ];

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, state, vehicleType, bio });
    setSavedMsg('Profile updated!');
    setTimeout(() => setSavedMsg(''), 2500);
  };

  const handlePwdChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPwd.length < 6) {
      setPwdMsg('New password must be at least 6 characters.');
      return;
    }
    const res = await changePassword(curPwd, newPwd);
    setPwdMsg(res.ok ? 'Password changed successfully.' : res.error || 'Error changing password.');
    if (res.ok) {
      setCurPwd('');
      setNewPwd('');
    }
  };

  const handleExport = () => {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'roadiva-learning-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="bg-gradient-to-br from-[#0F3D91] via-[#1648A8] to-[#2563EB] text-white">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center text-2xl font-extrabold">
              {user ? user.name.charAt(0).toUpperCase() : <User className="w-7 h-7" />}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold">{user ? user.name : 'Guest Learner'}</h1>
              <p className="text-xs sm:text-sm text-blue-100">
                {user ? `${user.email} • ${user.state}` : 'Sign in to save your personal profile details.'}
              </p>
            </div>
          </div>
          {user ? (
            <button
              onClick={logout}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-sm cursor-pointer w-fit"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          ) : (
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#0F3D91] font-bold text-sm hover:bg-blue-50 w-fit"
            >
              <LogIn className="w-4 h-4" />
              Login / Register
            </Link>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-12 gap-6">
        {/* Left Column: Personal Info & Settings */}
        <div className="lg:col-span-5 space-y-6">
          {/* Personal Info Form */}
          <section className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-[#0F3D91]" />
              <h2 className="text-lg font-extrabold text-slate-900">Personal Information</h2>
            </div>
            {user ? (
              <form onSubmit={handleProfileSave} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Full Name</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">State</label>
                    <input
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Vehicle</label>
                    <input
                      value={vehicleType}
                      onChange={(e) => setVehicleType(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Bio</label>
                  <textarea
                    rows={2}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-blue-500"
                  />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F3D91] hover:bg-[#1648A8] text-white text-xs font-bold cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Changes
                  </button>
                  {savedMsg && <span className="text-xs font-bold text-emerald-600">{savedMsg}</span>}
                </div>
              </form>
            ) : (
              <p className="text-xs text-slate-500 leading-relaxed">
                You are browsing in Guest mode. <Link to="/auth" className="text-[#0F3D91] font-bold hover:underline">Create an account or log in</Link> to edit personal details and protect your settings.
              </p>
            )}
          </section>

          {/* APK Download Card */}
          <section className="bg-gradient-to-br from-[#0F3D91] to-[#2563EB] text-white rounded-3xl p-6 shadow-md">
            <h2 className="text-lg font-extrabold">Roadiva Android App (APK)</h2>
            <p className="text-xs text-blue-100 mt-1 leading-relaxed">
              Install Roadiva directly on your Android phone for offline access to traffic rules, all 26 road signs, speed tables, penalties, and quizzes.
            </p>
            <a
              href="./downloads/roadiva.apk"
              download="Roadiva.apk"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#0F3D91] text-xs font-bold hover:bg-blue-50 transition"
            >
              <Download className="w-4 h-4" />
              Download Roadiva.apk
            </a>
          </section>

          {/* Account Settings */}
          <section className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-[#0F3D91]" />
              <h2 className="text-lg font-extrabold text-slate-900">Account Settings</h2>
            </div>

            {user && (
              <form onSubmit={handlePwdChange} className="space-y-2.5 pb-4 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-700">Change Password</p>
                <input
                  type="password"
                  placeholder="Current password"
                  value={curPwd}
                  onChange={(e) => setCurPwd(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-blue-500"
                />
                <input
                  type="password"
                  placeholder="New password (min 6 chars)"
                  value={newPwd}
                  onChange={(e) => setNewPwd(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-blue-500"
                />
                <div className="flex items-center justify-between">
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-xl bg-[#EBF2FF] text-[#0F3D91] text-xs font-bold cursor-pointer"
                  >
                    Update Password
                  </button>
                  {pwdMsg && <span className="text-[11px] font-semibold text-blue-700">{pwdMsg}</span>}
                </div>
              </form>
            )}

            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F4F7FC] hover:bg-[#EBF2FF] text-slate-700 text-xs font-bold border border-blue-100 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export JSON
              </button>
              <button
                onClick={resetProgress}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold border border-amber-200 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Progress
              </button>
              <button
                onClick={clearQuizHistory}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear Quiz History
              </button>
            </div>
          </section>
        </div>

        {/* Right Column: Progress, Quiz History, Saved Rules */}
        <div className="lg:col-span-7 space-y-6">
          {/* Learning Progress */}
          <section className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-extrabold text-slate-900">Learning Progress</h2>
              <span className="text-sm font-extrabold text-[#0F3D91]">{completionPct}%</span>
            </div>
            <div className="h-3 rounded-full bg-blue-50 overflow-hidden mb-4">
              <div className="h-full bg-[#2563EB] rounded-full transition-all" style={{ width: `${completionPct}%` }} />
            </div>
            <div className="flex flex-wrap gap-2">
              {LEARNING_MODULES.map((m) => {
                const done = learning.completedModules.includes(m.id);
                return (
                  <Link
                    key={m.id}
                    to={m.route}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                      done
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-[#F4F7FC] border-blue-100 text-slate-600 hover:bg-[#EBF2FF]'
                    }`}
                  >
                    <CheckCircle2 className={`w-3.5 h-3.5 ${done ? 'text-emerald-600' : 'text-slate-300'}`} />
                    {m.title}
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Quiz History */}
          <section className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <h2 className="text-lg font-extrabold text-slate-900">Quiz History</h2>
              </div>
              <Link to="/quiz" className="text-xs font-bold text-[#0F3D91] hover:underline">
                Take New Quiz →
              </Link>
            </div>
            {learning.quizHistory.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center bg-[#F4F7FC] rounded-2xl">
                No quiz attempts yet. Start one to track your scores here!
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-500">
                      <th className="py-2 pr-3 font-bold">Quiz</th>
                      <th className="py-2 px-3 font-bold">Date</th>
                      <th className="py-2 px-3 font-bold">Score</th>
                      <th className="py-2 pl-3 text-right font-bold">%</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {learning.quizHistory.map((q) => (
                      <tr key={q.id}>
                        <td className="py-2.5 pr-3 font-bold text-slate-900">{q.quizType}</td>
                        <td className="py-2.5 px-3 text-slate-500">{new Date(q.date).toLocaleDateString('en-IN')}</td>
                        <td className="py-2.5 px-3 font-medium">{q.correctAnswers}/{q.totalQuestions}</td>
                        <td className="py-2.5 pl-3 text-right">
                          <span
                            className={`px-2 py-0.5 rounded-full font-extrabold ${
                              q.percentage >= 75
                                ? 'bg-emerald-100 text-emerald-700'
                                : q.percentage >= 50
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-rose-100 text-rose-700'
                            }`}
                          >
                            {q.percentage}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Saved Traffic Rules & Provisions */}
          <section className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <Bookmark className="w-5 h-5 text-[#0F3D91]" />
              <h2 className="text-lg font-extrabold text-slate-900">Saved Traffic Rules ({savedItems.length})</h2>
            </div>
            {savedItems.length === 0 ? (
              <p className="text-xs text-slate-500">Bookmark any rule or legal section to access it quickly here.</p>
            ) : (
              <div className="space-y-2.5">
                {savedItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 p-3.5 rounded-2xl bg-[#F4F7FC] border border-blue-100/70"
                  >
                    <Link to={item.route} className="min-w-0">
                      <p className="text-xs font-extrabold text-[#0F3D91] truncate">{item.title}</p>
                      <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{item.sub}</p>
                    </Link>
                    <button
                      onClick={() => toggleSavedRule(item.id)}
                      className="text-slate-400 hover:text-rose-600 p-1 shrink-0 cursor-pointer"
                      aria-label="Remove saved rule"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

