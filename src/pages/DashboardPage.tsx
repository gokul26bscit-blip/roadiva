import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Signpost,
  Trophy,
  AlertTriangle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LEARNING_MODULES } from '../types';
import { TRAFFIC_SIGNS } from '../data/trafficSigns';
import { TrafficSignSvg } from '../components/TrafficSignSvg';

export const DashboardPage: React.FC = () => {
  const { user, learning } = useApp();

  const totalModules = LEARNING_MODULES.length;
  const completedCount = learning.completedModules.length;
  const pct = Math.round((completedCount / totalModules) * 100);

  const avgScore =
    learning.quizHistory.length > 0
      ? Math.round(
          learning.quizHistory.reduce((sum, q) => sum + q.percentage, 0) /
            learning.quizHistory.length
        )
      : 0;

  const featuredSigns = TRAFFIC_SIGNS.filter((s) =>
    ['stop', 'give-way', 'pedestrian-crossing', 'no-entry', 'hospital', 'speed-limit-50'].includes(s.id)
  );

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0F3D91] via-[#1648A8] to-[#2563EB] text-white">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-2">
              Personal Learning Dashboard
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold">
              {user ? `Hello, ${user.name}!` : 'Welcome, Learner!'}
            </h1>
            <p className="text-sm text-blue-100 mt-1">
              {user
                ? `${user.state} • ${user.vehicleType}`
                : 'Exploring as guest. Log in to keep a personal profile.'}
            </p>
          </div>
          <div className="flex gap-3">
            {!user && (
              <Link
                to="/auth"
                className="px-4 py-2.5 rounded-xl bg-white text-[#0F3D91] font-bold text-sm hover:bg-blue-50 transition"
              >
                Sign In / Register
              </Link>
            )}
            <Link
              to="/quiz"
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm transition inline-flex items-center gap-2"
            >
              <Trophy className="w-4 h-4" />
              Start Quiz
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-xs">
            <div className="flex items-center justify-between text-blue-700 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Progress</span>
              <BookOpen className="w-4 h-4" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{pct}%</p>
            <p className="text-xs text-slate-500 mt-0.5">{completedCount} of {totalModules} modules</p>
            <div className="mt-3 h-2 rounded-full bg-blue-50 overflow-hidden">
              <div className="h-full bg-[#2563EB] rounded-full transition-all" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-xs">
            <div className="flex items-center justify-between text-emerald-600 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Avg Quiz Score</span>
              <Trophy className="w-4 h-4" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900">
              {learning.quizHistory.length > 0 ? `${avgScore}%` : '—'}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">{learning.quizHistory.length} attempts recorded</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-xs">
            <div className="flex items-center justify-between text-indigo-600 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Saved Rules</span>
              <Bookmark className="w-4 h-4" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{learning.savedRuleIds.length}</p>
            <Link to="/profile" className="text-xs text-[#0F3D91] font-semibold hover:underline mt-0.5 inline-block">
              View bookmarks →
            </Link>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-xs">
            <div className="flex items-center justify-between text-amber-600 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Road Safety</span>
              <ShieldCheck className="w-4 h-4" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900">26</p>
            <p className="text-xs text-slate-500 mt-0.5">IRC:67 road signs illustrated</p>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Learning Modules Checklist */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-slate-900">Traffic Rules Learning Modules</h2>
              <span className="text-xs font-bold text-[#0F3D91] bg-[#EBF2FF] px-3 py-1 rounded-full">
                {completedCount}/{totalModules} Done
              </span>
            </div>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {LEARNING_MODULES.map((m) => {
                const done = learning.completedModules.includes(m.id);
                return (
                  <Link
                    key={m.id}
                    to={m.route}
                    className={`flex items-center justify-between gap-2 px-3.5 py-3 rounded-xl border text-sm font-semibold transition ${
                      done
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                        : 'bg-[#F4F7FC] border-blue-100/70 text-slate-800 hover:bg-[#EBF2FF]'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${done ? 'text-emerald-600' : 'text-slate-300'}`} />
                      <span className="truncate">{m.title}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Quiz Scores & Recently Viewed */}
          <div className="lg:col-span-5 space-y-6">
            {/* Recent Quiz Scores */}
            <div className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-extrabold text-slate-900">Quiz Scores</h2>
                <Link to="/quiz" className="text-xs font-bold text-[#0F3D91] hover:underline">
                  Take Quiz →
                </Link>
              </div>
              {learning.quizHistory.length === 0 ? (
                <div className="text-center py-6 bg-[#F4F7FC] rounded-2xl">
                  <Trophy className="w-7 h-7 text-blue-300 mx-auto mb-2" />
                  <p className="text-xs text-slate-500">No quizzes attempted yet. Try your first test!</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {learning.quizHistory.slice(0, 4).map((q) => (
                    <div key={q.id} className="flex items-center justify-between p-3 rounded-xl bg-[#F4F7FC] border border-blue-100/60">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{q.quizType}</p>
                        <p className="text-[11px] text-slate-500">{new Date(q.date).toLocaleDateString('en-IN')}</p>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                          q.percentage >= 75
                            ? 'bg-emerald-100 text-emerald-700'
                            : q.percentage >= 50
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {q.percentage}% ({q.correctAnswers}/{q.totalQuestions})
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recently Viewed Topics */}
            <div className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-[#0F3D91]" />
                <h2 className="text-lg font-extrabold text-slate-900">Recently Viewed</h2>
              </div>
              {learning.recentItems.length === 0 ? (
                <p className="text-xs text-slate-500">Topics you visit will appear here automatically.</p>
              ) : (
                <div className="space-y-2">
                  {learning.recentItems.slice(0, 5).map((item) => (
                    <Link
                      key={item.id}
                      to={item.route}
                      className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#EBF2FF] transition text-xs"
                    >
                      <span className="font-semibold text-slate-800 truncate">{item.title}</span>
                      <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full shrink-0">
                        {item.type}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Important Signs & Road Safety Awareness Banner */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Signpost className="w-5 h-5 text-[#0F3D91]" />
                <h2 className="text-lg font-extrabold text-slate-900">Important Traffic Signs</h2>
              </div>
              <Link to="/signs" className="text-xs font-bold text-[#0F3D91] hover:underline">
                View all 26 signs →
              </Link>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {featuredSigns.map((sign) => (
                <Link
                  key={sign.id}
                  to="/signs"
                  className="p-2.5 rounded-2xl bg-[#F4F7FC] hover:bg-[#EBF2FF] transition flex flex-col items-center text-center border border-blue-100/60"
                >
                  <TrafficSignSvg signId={sign.id} size={52} />
                  <span className="mt-1.5 text-[11px] font-bold text-slate-800 leading-tight">{sign.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-3xl p-6 flex flex-col justify-between shadow-sm">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-xs font-semibold mb-3">
                <AlertTriangle className="w-3.5 h-3.5" />
                Road Safety Tip
              </span>
              <h3 className="text-lg font-extrabold">The Golden Hour Saves Lives</h3>
              <p className="text-xs text-emerald-50 mt-2 leading-relaxed">
                Under <strong>Section 134A</strong> of the MV Act, Good Samaritans who help accident victims are legally protected from liability, detention, and harassment. Dial <strong>112</strong> or <strong>108</strong> immediately.
              </p>
            </div>
            <Link
              to="/accidents"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold bg-white text-emerald-800 px-4 py-2 rounded-xl w-fit hover:bg-emerald-50 transition"
            >
              Emergency Guide <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

