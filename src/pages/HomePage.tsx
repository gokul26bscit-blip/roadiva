import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Download,
  FileText,
  Gauge,
  HelpCircle,
  IdCard,
  LayoutDashboard,
  PhoneCall,
  Scale,
  Search,
  ShieldCheck,
  Signpost,
  TrafficCone,
  Trophy,
} from 'lucide-react';
import { RoadivaLogo } from '../components/RoadivaLogo';
import { GlobalSearchModal } from '../components/GlobalSearchModal';
import { TrafficSignSvg } from '../components/TrafficSignSvg';
import { LEGAL_PROVISIONS } from '../data/legalData';
import { useApp } from '../context/AppContext';
import { LEARNING_MODULES } from '../types';

const CATEGORIES = [
  { to: '/traffic-rules', title: 'Traffic Rules', desc: 'Road discipline, lane rules, signals & examples', icon: BookOpen, color: 'bg-blue-50 text-blue-700' },
  { to: '/signals', title: 'Traffic Signals', desc: 'Red, yellow & green lights simulator', icon: TrafficCone, color: 'bg-amber-50 text-amber-700' },
  { to: '/signs', title: 'Traffic Signs', desc: '26 IRC:67 regulatory, warning & info signs', icon: Signpost, color: 'bg-indigo-50 text-indigo-700' },
  { to: '/road-safety', title: 'Road Safety', desc: 'Helmets, seat belts & defensive driving', icon: ShieldCheck, color: 'bg-emerald-50 text-emerald-700' },
  { to: '/driving-licence', title: 'Driving Licence', desc: 'Age limits, LL validity & renewal guide', icon: IdCard, color: 'bg-sky-50 text-sky-700' },
  { to: '/documents', title: 'Vehicle Documents', desc: 'RC, DL, Insurance, PUC & DigiLocker', icon: FileText, color: 'bg-cyan-50 text-cyan-700' },
  { to: '/speed-parking', title: 'Speed & Parking', desc: 'MoRTH limits, overtaking & safe distance', icon: Gauge, color: 'bg-violet-50 text-violet-700' },
  { to: '/penalties', title: 'Violations & Fines', desc: 'MV Amendment Act 2019 penalty table', icon: AlertTriangle, color: 'bg-rose-50 text-rose-700' },
  { to: '/accidents', title: 'Accident Response', desc: 'Emergency numbers & Good Samaritan law', icon: PhoneCall, color: 'bg-red-50 text-red-700' },
  { to: '/mv-act', title: 'Motor Vehicles Act', desc: 'Simplified 1988 Act & key sections', icon: Scale, color: 'bg-slate-100 text-slate-800' },
  { to: '/quiz', title: 'Practice Quizzes', desc: 'Rules, Signs & Tiered Knowledge Tests', icon: Trophy, color: 'bg-blue-100 text-[#0F3D91]' },
  { to: '/faqs', title: 'FAQs', desc: '18 quick answers to common traffic doubts', icon: HelpCircle, color: 'bg-teal-50 text-teal-700' },
];

export const HomePage: React.FC = () => {
  const { user, learning } = useApp();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchDraft, setSearchDraft] = useState('');

  const completionPct = Math.round((learning.completedModules.length / LEARNING_MODULES.length) * 100);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(true);
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#0A2458] via-[#0F3D91] to-[#2563EB] text-white relative overflow-hidden">
        <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute -left-20 -bottom-20 w-72 h-72 rounded-full bg-blue-400/15 blur-2xl" />
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 relative grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-semibold mb-4">
              <span>Legal Awareness • Indian Traffic Rules</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              {user ? `Welcome back, ${user.name.split(' ')[0]}!` : 'Welcome to Roadiva'}
              <span className="block text-blue-200 text-2xl sm:text-3xl mt-1.5 font-bold">
                Learn Indian Traffic Law the Simple Way.
              </span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-blue-100 max-w-2xl leading-relaxed">
              Legal information about traffic rules shouldn’t be confusing. Roadiva turns the Motor Vehicles Act, 1988, road signs, penalties, and safety regulations into concise explanations, real-road examples, and interactive quizzes.
            </p>

            {/* Hero Search Bar */}
            <form onSubmit={handleSearchSubmit} className="mt-6 max-w-xl flex items-center bg-white rounded-2xl p-1.5 shadow-xl">
              <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
              <input
                type="text"
                value={searchDraft}
                onChange={(e) => setSearchDraft(e.target.value)}
                onFocus={() => setSearchOpen(true)}
                placeholder="Search traffic rules, signs, fines, licence, DigiLocker..."
                className="w-full px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-[#0F3D91] hover:bg-[#1648A8] text-white text-sm font-semibold shrink-0 transition cursor-pointer"
              >
                Search
              </button>
            </form>

            {/* Primary CTAs */}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/traffic-rules"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#0F3D91] font-bold text-sm hover:bg-blue-50 transition shadow-md"
              >
                Start Learning
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/quiz"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-500/30 hover:bg-blue-500/45 border border-white/30 text-white font-bold text-sm transition"
              >
                <Trophy className="w-4 h-4" />
                Take a Quiz
              </Link>
              <a
                href="./downloads/roadiva.apk"
                download="Roadiva.apk"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm transition shadow-md"
              >
                <Download className="w-4 h-4" />
                Download APK
              </a>
            </div>
          </div>

          {/* Right Highlight Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 text-white shadow-2xl">
              <div className="flex items-center justify-between mb-5">
                <RoadivaLogo inverted showTagline />
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 transition"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  Dashboard
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-5">
                <div className="bg-white/95 rounded-2xl p-2.5 flex flex-col items-center">
                  <TrafficSignSvg signId="stop" size={56} />
                  <span className="text-[11px] font-bold text-slate-800 mt-1">Stop</span>
                </div>
                <div className="bg-white/95 rounded-2xl p-2.5 flex flex-col items-center">
                  <TrafficSignSvg signId="school-ahead" size={56} />
                  <span className="text-[11px] font-bold text-slate-800 mt-1">School</span>
                </div>
                <div className="bg-white/95 rounded-2xl p-2.5 flex flex-col items-center">
                  <TrafficSignSvg signId="hospital" size={56} />
                  <span className="text-[11px] font-bold text-slate-800 mt-1">Hospital</span>
                </div>
              </div>
              <div className="bg-white/10 rounded-2xl p-4">
                <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                  <span>Your Learning Progress</span>
                  <span>{completionPct}% ({learning.completedModules.length}/{LEARNING_MODULES.length})</span>
                </div>
                <div className="h-2.5 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-400 rounded-full transition-all duration-500"
                    style={{ width: `${completionPct}%` }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-blue-100">
                  <span>Quizzes taken: <strong className="text-white">{learning.quizHistory.length}</strong></span>
                  <span>Saved rules: <strong className="text-white">{learning.savedRuleIds.length}</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Traffic Rules Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 py-10 md:py-12">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Explore Topics</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-0.5">Traffic Rules & Learning Modules</h2>
          </div>
          <Link to="/dashboard" className="text-sm font-semibold text-[#0F3D91] hover:underline hidden sm:inline-flex items-center gap-1">
            Open Dashboard <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.to}
              to={cat.to}
              className="group bg-white rounded-2xl p-5 border border-blue-100/80 shadow-xs hover:shadow-md hover:border-blue-300 transition flex flex-col justify-between"
            >
              <div>
                <span className={`inline-flex p-2.5 rounded-xl ${cat.color} mb-3`}>
                  <cat.icon className="w-5 h-5" />
                </span>
                <h3 className="font-bold text-slate-900 group-hover:text-[#0F3D91] transition">{cat.title}</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{cat.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D91]">
                Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick Legal Reference Preview + Quiz CTA */}
      <section className="max-w-7xl mx-auto px-4 pb-12 grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Concise Law</span>
              <h2 className="text-xl font-extrabold text-slate-900">Quick Legal Reference</h2>
            </div>
            <Link to="/reference" className="text-xs font-bold text-[#0F3D91] bg-[#EBF2FF] px-3 py-1.5 rounded-full hover:bg-blue-100 transition">
              View All Provisions
            </Link>
          </div>
          <div className="space-y-3">
            {LEGAL_PROVISIONS.slice(0, 4).map((prov) => (
              <Link
                key={prov.id}
                to="/reference"
                className="block p-4 rounded-2xl bg-[#F4F7FC] hover:bg-[#EBF2FF] transition border border-blue-100/60"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold text-[#0F3D91]">{prov.section} • {prov.act}</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white text-slate-600 border border-blue-100">
                    {prov.category}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-slate-900">{prov.title}</h3>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">{prov.summary}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Quiz Section CTA */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#0F3D91] to-[#2563EB] rounded-3xl p-6 text-white flex flex-col justify-between shadow-lg">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-4">
              <Trophy className="w-3.5 h-3.5 text-amber-300" />
              Test Your Knowledge
            </span>
            <h2 className="text-2xl font-extrabold leading-snug">Ready to test your traffic law awareness?</h2>
            <p className="mt-2.5 text-sm text-blue-100 leading-relaxed">
              Practice with multiple-choice questions, identify Indian road signs visually, or take our Beginner, Intermediate, and Advanced tests with instant explanations.
            </p>
            <div className="mt-5 space-y-2.5">
              <Link to="/quiz/rules" className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 transition text-sm font-semibold">
                <span>Traffic Rules MCQ Quiz (10 Qs)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/quiz/signs" className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 transition text-sm font-semibold">
                <span>Traffic Signs Identification (10 Qs)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/quiz" className="flex items-center justify-between px-4 py-3 rounded-xl bg-white text-[#0F3D91] hover:bg-blue-50 transition text-sm font-bold">
                <span>Beginner / Intermediate / Advanced</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <p className="mt-6 text-[11px] text-blue-200">
            All scores and answer reviews are automatically saved to your Profile & Dashboard.
          </p>
        </div>
      </section>

      {searchOpen && (
        <GlobalSearchModal
          initialQuery={searchDraft}
          onClose={() => setSearchOpen(false)}
        />
      )}
    </div>
  );
};

