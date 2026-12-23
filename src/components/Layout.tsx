import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Download,
  HelpCircle,
  Home,
  LayoutDashboard,
  LogIn,
  Menu,
  Search,
  ShieldAlert,
  Signpost,
  Trophy,
  User,
  X,
  Scale,
  PhoneCall,
} from 'lucide-react';
import { RoadivaLogo } from './RoadivaLogo';
import { GlobalSearchModal } from './GlobalSearchModal';
import { useApp } from '../context/AppContext';
import { OFFICIAL_SOURCES } from '../types';

const PRIMARY_NAV = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/traffic-rules', label: 'Traffic Rules', icon: BookOpen },
  { to: '/signs', label: 'Traffic Signs', icon: Signpost },
  { to: '/quiz', label: 'Quiz', icon: Trophy },
  { to: '/reference', label: 'Quick Reference', icon: Scale },
  { to: '/profile', label: 'Profile', icon: User },
];

const ALL_MODULES_LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/traffic-rules', label: 'Basic Traffic Rules', icon: BookOpen },
  { to: '/signals', label: 'Traffic Signals', icon: ShieldAlert },
  { to: '/signs', label: 'Traffic Signs (IRC:67)', icon: Signpost },
  { to: '/road-safety', label: 'Road Safety Awareness', icon: ShieldAlert },
  { to: '/driving-licence', label: 'Driving Licence Guide', icon: BookOpen },
  { to: '/documents', label: 'Vehicle Documents', icon: Scale },
  { to: '/speed-parking', label: 'Speed, Overtaking & Parking', icon: Signpost },
  { to: '/penalties', label: 'Violations & Penalties', icon: Scale },
  { to: '/accidents', label: 'Accident & Emergency', icon: PhoneCall },
  { to: '/mv-act', label: 'Motor Vehicles Act, 1988', icon: Scale },
  { to: '/faqs', label: 'FAQs', icon: HelpCircle },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useApp();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FC] text-slate-900">
      {/* Top Emergency Bar */}
      <div className="bg-[#0A2458] text-blue-100 text-xs safe-top">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 overflow-x-auto whitespace-nowrap">
            <span className="font-semibold text-white">Indian Road Emergency:</span>
            <a href="tel:112" className="hover:text-white font-medium underline underline-offset-2">
              112 (All)
            </a>
            <a href="tel:108" className="hover:text-white font-medium underline underline-offset-2">
              108 (Ambulance)
            </a>
            <a href="tel:1033" className="hover:text-white font-medium underline underline-offset-2 hidden sm:inline">
              1033 (Highway)
            </a>
          </div>
          <a
            href="./downloads/roadiva.apk"
            download="Roadiva.apk"
            className="inline-flex items-center gap-1.5 bg-blue-500/25 hover:bg-blue-500/40 text-white px-2.5 py-0.5 rounded-full font-medium transition shrink-0"
          >
            <Download className="w-3 h-3" />
            <span>Download APK</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-blue-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-700 hover:bg-blue-50 transition"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link to="/" className="shrink-0">
              <RoadivaLogo showTagline />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-semibold transition flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#EBF2FF] text-[#0F3D91]'
                      : 'text-slate-600 hover:text-[#0F3D91] hover:bg-slate-50'
                  }`
                }
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F4F7FC] hover:bg-[#EBF2FF] text-slate-600 hover:text-[#0F3D91] text-sm font-medium border border-blue-100 transition"
              aria-label="Search Roadiva"
            >
              <Search className="w-4 h-4" />
              <span className="hidden md:inline">Search rules...</span>
            </button>

            <Link
              to="/dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold text-[#0F3D91] bg-[#EBF2FF] hover:bg-blue-100 transition"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden xl:inline">Dashboard</span>
            </Link>

            {user ? (
              <button
                onClick={() => navigate('/profile')}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0F3D91] hover:bg-[#1648A8] text-white text-sm font-semibold transition"
              >
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <span className="hidden sm:inline max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
              </button>
            ) : (
              <Link
                to="/auth"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F3D91] hover:bg-[#1648A8] text-white text-sm font-semibold transition shadow-xs"
              >
                <LogIn className="w-4 h-4" />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Slide-out Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs" onClick={() => setDrawerOpen(false)} />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col">
            <div className="p-4 border-b border-blue-100 flex items-center justify-between bg-[#0F3D91] text-white">
              <RoadivaLogo inverted showTagline />
              <button onClick={() => setDrawerOpen(false)} className="p-1.5 rounded-lg hover:bg-white/10">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              <p className="px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Learning Modules
              </p>
              {ALL_MODULES_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#EBF2FF] hover:text-[#0F3D91]"
                >
                  <item.icon className="w-4 h-4 text-blue-600" />
                  {item.label}
                </Link>
              ))}
              <p className="px-3 pt-4 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Practice & Account
              </p>
              <Link
                to="/quiz"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#EBF2FF] hover:text-[#0F3D91]"
              >
                <Trophy className="w-4 h-4 text-blue-600" />
                Quizzes & Tests
              </Link>
              <Link
                to="/reference"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#EBF2FF] hover:text-[#0F3D91]"
              >
                <Scale className="w-4 h-4 text-blue-600" />
                Quick Legal Reference
              </Link>
              <Link
                to="/profile"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#EBF2FF] hover:text-[#0F3D91]"
              >
                <User className="w-4 h-4 text-blue-600" />
                Profile & Progress
              </Link>
            </div>
            <div className="p-3 border-t border-blue-100 bg-[#F4F7FC]">
              <a
                href="./downloads/roadiva.apk"
                download="Roadiva.apk"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0F3D91] text-white text-sm font-semibold"
              >
                <Download className="w-4 h-4" />
                Download Android APK
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 w-full pb-20 lg:pb-8">{children}</main>

      {/* Footer */}
      <footer className="bg-[#0A2458] text-blue-100 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-4 gap-8">
          <div>
            <RoadivaLogo inverted showTagline />
            <p className="mt-3 text-xs text-blue-200 leading-relaxed">
              Simplifying Indian traffic rules, road signs, penalties, and the Motor Vehicles Act, 1988 into clear, accessible legal awareness for students and everyday road users.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white text-sm mb-3">Learning Modules</h4>
            <ul className="space-y-1.5 text-xs">
              <li><Link to="/traffic-rules" className="hover:text-white">Basic Traffic Rules</Link></li>
              <li><Link to="/signals" className="hover:text-white">Traffic Signals</Link></li>
              <li><Link to="/signs" className="hover:text-white">Traffic Signs (IRC:67)</Link></li>
              <li><Link to="/road-safety" className="hover:text-white">Road Safety Awareness</Link></li>
              <li><Link to="/driving-licence" className="hover:text-white">Driving Licence Guide</Link></li>
              <li><Link to="/documents" className="hover:text-white">Vehicle Documents</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white text-sm mb-3">Legal & Practice</h4>
            <ul className="space-y-1.5 text-xs">
              <li><Link to="/speed-parking" className="hover:text-white">Speed, Overtaking & Parking</Link></li>
              <li><Link to="/penalties" className="hover:text-white">Violations & Penalties</Link></li>
              <li><Link to="/mv-act" className="hover:text-white">Motor Vehicles Act, 1988</Link></li>
              <li><Link to="/quiz" className="hover:text-white">Interactive Quizzes</Link></li>
              <li><Link to="/reference" className="hover:text-white">Quick Legal Reference</Link></li>
              <li><Link to="/faqs" className="hover:text-white">Frequently Asked Questions</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white text-sm mb-3">Official Government Sources</h4>
            <ul className="space-y-1.5 text-xs">
              <li><a href={OFFICIAL_SOURCES.parivahan} target="_blank" rel="noreferrer" className="hover:text-white underline-offset-2 hover:underline">Parivahan Sewa (MoRTH) ↗</a></li>
              <li><a href={OFFICIAL_SOURCES.sarathi} target="_blank" rel="noreferrer" className="hover:text-white underline-offset-2 hover:underline">Sarathi DL Portal ↗</a></li>
              <li><a href={OFFICIAL_SOURCES.echallan} target="_blank" rel="noreferrer" className="hover:text-white underline-offset-2 hover:underline">e-Challan Portal ↗</a></li>
              <li><a href={OFFICIAL_SOURCES.indiaCodeMVAct} target="_blank" rel="noreferrer" className="hover:text-white underline-offset-2 hover:underline">India Code — MV Act ↗</a></li>
              <li><a href={OFFICIAL_SOURCES.digilocker} target="_blank" rel="noreferrer" className="hover:text-white underline-offset-2 hover:underline">DigiLocker ↗</a></li>
            </ul>
            <a
              href="./downloads/roadiva.apk"
              download="Roadiva.apk"
              className="mt-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition"
            >
              <Download className="w-3.5 h-3.5" />
              Download Roadiva APK
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-blue-300">
          © 2026 Roadiva Legal Awareness Project • Educational resource based on Motor Vehicles Act, 1988 & Amendment Act, 2019. Always verify state-specific compounding fines with official portals.
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white border-t border-blue-100 shadow-[0_-4px_20px_rgba(15,61,145,0.08)] safe-bottom">
        <div className="grid grid-cols-6 h-16">
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition ${
                  isActive ? 'text-[#0F3D91]' : 'text-slate-500'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className={`p-1 rounded-full ${isActive ? 'bg-[#EBF2FF]' : ''}`}>
                    <item.icon className="w-4 h-4" />
                  </span>
                  <span className="truncate max-w-full px-0.5">
                    {item.label === 'Quick Reference' ? 'Ref' : item.label === 'Traffic Rules' ? 'Rules' : item.label === 'Traffic Signs' ? 'Signs' : item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Global Search Modal */}
      {searchOpen && <GlobalSearchModal onClose={() => setSearchOpen(false)} />}
    </div>
  );
};

