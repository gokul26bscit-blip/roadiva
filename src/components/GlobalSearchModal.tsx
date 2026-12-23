import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, BookOpen, Signpost, Scale, AlertTriangle, HelpCircle, ShieldCheck } from 'lucide-react';
import { TRAFFIC_RULES, SAFETY_TOPICS } from '../data/trafficRules';
import { TRAFFIC_SIGNS } from '../data/trafficSigns';
import { LEGAL_PROVISIONS, PENALTIES, VEHICLE_DOCUMENTS } from '../data/legalData';
import { FAQ_ITEMS } from '../data/faqs';

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  group: string;
  route: string;
  searchText: string;
}

const ALL_SEARCH_ENTRIES: SearchEntry[] = [
  ...TRAFFIC_RULES.map((r) => ({
    id: r.id,
    title: r.title,
    subtitle: `${r.category} • ${r.legalRef}`,
    group: 'Traffic Rules',
    route: '/traffic-rules',
    searchText: `${r.title} ${r.summary} ${r.category} ${r.legalRef} ${r.explanation.join(' ')}`.toLowerCase(),
  })),
  ...TRAFFIC_SIGNS.map((s) => ({
    id: s.id,
    title: `${s.name} Sign`,
    subtitle: `${s.category} • ${s.meaning}`,
    group: 'Traffic Signs',
    route: '/signs',
    searchText: `${s.name} ${s.category} ${s.meaning} ${s.explanation} ${s.legalRef}`.toLowerCase(),
  })),
  ...SAFETY_TOPICS.map((t) => ({
    id: t.id,
    title: t.title,
    subtitle: `${t.badge} • ${t.summary}`,
    group: 'Road Safety',
    route: '/road-safety',
    searchText: `${t.title} ${t.summary} ${t.keyPoints.join(' ')} ${t.legalRef}`.toLowerCase(),
  })),
  ...PENALTIES.map((p) => ({
    id: p.id,
    title: p.offence,
    subtitle: `${p.section} • 1st: ${p.firstOffence}`,
    group: 'Penalties',
    route: '/penalties',
    searchText: `${p.offence} ${p.section} ${p.category} ${p.firstOffence} ${p.notes}`.toLowerCase(),
  })),
  ...LEGAL_PROVISIONS.map((l) => ({
    id: l.id,
    title: `${l.section}: ${l.title}`,
    subtitle: `${l.act} • ${l.summary}`,
    group: 'Legal Reference',
    route: '/reference',
    searchText: `${l.title} ${l.section} ${l.act} ${l.summary} ${l.plainEnglish} ${l.category}`.toLowerCase(),
  })),
  ...VEHICLE_DOCUMENTS.map((d) => ({
    id: d.id,
    title: d.name,
    subtitle: `${d.mandatory} • ${d.legalRef}`,
    group: 'Documents & Licence',
    route: '/documents',
    searchText: `${d.name} ${d.short} ${d.description} ${d.legalRef}`.toLowerCase(),
  })),
  ...FAQ_ITEMS.map((f) => ({
    id: f.id,
    title: f.question,
    subtitle: `${f.category} • ${f.legalRef}`,
    group: 'FAQs',
    route: '/faqs',
    searchText: `${f.question} ${f.answer} ${f.category} ${f.legalRef}`.toLowerCase(),
  })),
  {
    id: 'dl-guide-search',
    title: 'Indian Driving Licence Eligibility & Renewal',
    subtitle: 'Age 16 / 18 / 20 • Learner Licence • Permanent DL • Form 1A',
    group: 'Documents & Licence',
    route: '/driving-licence',
    searchText: 'driving licence learner licence age 16 18 20 renewal sarathi parivahan permanent dl form 1a'.toLowerCase(),
  },
];

const GROUP_ICONS: Record<string, React.ReactNode> = {
  'Traffic Rules': <BookOpen className="w-4 h-4 text-blue-600" />,
  'Traffic Signs': <Signpost className="w-4 h-4 text-indigo-600" />,
  'Road Safety': <ShieldCheck className="w-4 h-4 text-emerald-600" />,
  'Penalties': <AlertTriangle className="w-4 h-4 text-amber-600" />,
  'Legal Reference': <Scale className="w-4 h-4 text-blue-700" />,
  'Documents & Licence': <BookOpen className="w-4 h-4 text-sky-600" />,
  'FAQs': <HelpCircle className="w-4 h-4 text-slate-600" />,
};

export const GlobalSearchModal: React.FC<{ onClose: () => void; initialQuery?: string }> = ({
  onClose,
  initialQuery = '',
}) => {
  const [query, setQuery] = useState(initialQuery);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_SEARCH_ENTRIES.slice(0, 8);
    return ALL_SEARCH_ENTRIES.filter((entry) => entry.searchText.includes(q)).slice(0, 18);
  }, [query]);

  const handleSelect = (route: string) => {
    onClose();
    navigate(route);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 bg-slate-900/60 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-blue-100 overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-blue-100">
          <Search className="w-5 h-5 text-[#0F3D91] shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search rules, signs, helmet fine, DigiLocker, driving licence, 134A..."
            className="w-full text-sm md:text-base outline-none bg-transparent text-slate-900 placeholder:text-slate-400"
          />
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              No results found for <span className="font-semibold text-slate-800">"{query}"</span>. Try keywords like <span className="text-blue-700 font-medium">helmet</span>, <span className="text-blue-700 font-medium">speed</span>, <span className="text-blue-700 font-medium">PUC</span>, or <span className="text-blue-700 font-medium">stop</span>.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {results.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.route)}
                  className="w-full text-left flex items-center justify-between gap-3 px-3 py-3 rounded-xl hover:bg-[#EBF2FF]/70 transition cursor-pointer"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="mt-0.5 p-2 rounded-lg bg-[#F4F7FC] shrink-0">
                      {GROUP_ICONS[item.group]}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">{item.title}</p>
                      <p className="text-xs text-slate-500 truncate mt-0.5">{item.subtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-[#0F3D91]">
                      {item.group}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

