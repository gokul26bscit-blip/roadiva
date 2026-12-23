import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Trophy, X } from 'lucide-react';
import { ModuleHeader } from '../components/ModuleHeader';
import { TRAFFIC_SIGNS } from '../data/trafficSigns';
import { TrafficSignSvg } from '../components/TrafficSignSvg';
import { SignCategory, TrafficSign } from '../types';

const CATEGORY_TABS: ('All' | SignCategory)[] = ['All', 'Regulatory', 'Warning', 'Informatory'];

export const TrafficSignsPage: React.FC = () => {
  const [category, setCategory] = useState<'All' | SignCategory>('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<TrafficSign | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TRAFFIC_SIGNS.filter((sign) => {
      if (category !== 'All' && sign.category !== category) return false;
      if (!q) return true;
      return `${sign.name} ${sign.meaning} ${sign.explanation} ${sign.category}`.toLowerCase().includes(q);
    });
  }, [category, query]);

  return (
    <div>
      <ModuleHeader
        moduleId="traffic-signs"
        badge="IRC:67 Standard • 26 Illustrated Signs"
        title="Indian Traffic Signs Library"
        description="Learn Regulatory (Mandatory), Warning (Cautionary), and Informatory (Guide) signs with crisp vector illustrations, meanings, shapes, and simple explanations."
        route="/signs"
      />

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Shape Legend */}
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-4 border border-rose-100 flex items-center gap-3">
            <span className="w-10 h-10 rounded-full border-4 border-red-600 bg-white shrink-0" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">Regulatory / Mandatory</h3>
              <p className="text-xs text-slate-500">Circles (plus STOP octagon & Give Way triangle). Legally compulsory.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-amber-100 flex items-center gap-3">
            <span className="w-0 h-0 border-l-[20px] border-r-[20px] border-b-[34px] border-l-transparent border-r-transparent border-b-red-600 shrink-0" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">Warning / Cautionary</h3>
              <p className="text-xs text-slate-500">Red-bordered triangles alerting you to hazards ahead.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-blue-100 flex items-center gap-3">
            <span className="w-10 h-10 rounded-lg bg-[#0F4DA8] shrink-0" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">Informatory / Guide</h3>
              <p className="text-xs text-slate-500">Blue squares/rectangles showing facilities and services.</p>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-blue-100 shadow-xs">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setCategory(tab)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  category === tab
                    ? 'bg-[#0F3D91] text-white'
                    : 'bg-[#F4F7FC] text-slate-600 hover:bg-[#EBF2FF]'
                }`}
              >
                {tab} ({tab === 'All' ? TRAFFIC_SIGNS.length : TRAFFIC_SIGNS.filter((s) => s.category === tab).length})
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search signs..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#F4F7FC] border border-blue-100 text-xs outline-none focus:border-blue-500"
              />
            </div>
            <Link
              to="/quiz/signs"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0 transition"
            >
              <Trophy className="w-3.5 h-3.5" />
              Signs Quiz
            </Link>
          </div>
        </div>

        {/* Signs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((sign) => (
            <button
              key={sign.id}
              onClick={() => setSelected(sign)}
              className="text-left bg-white rounded-2xl p-5 border border-blue-100 shadow-xs hover:shadow-md hover:border-blue-300 transition flex flex-col cursor-pointer"
            >
              <div className="flex items-center justify-between w-full mb-3">
                <span
                  className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                    sign.category === 'Regulatory'
                      ? 'bg-rose-50 text-rose-700'
                      : sign.category === 'Warning'
                      ? 'bg-amber-50 text-amber-800'
                      : 'bg-blue-50 text-blue-700'
                  }`}
                >
                  {sign.category}
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Tap for details</span>
              </div>
              <div className="flex justify-center py-3">
                <TrafficSignSvg signId={sign.id} size={92} />
              </div>
              <h3 className="font-extrabold text-slate-900 mt-2">{sign.name}</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{sign.meaning}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Sign Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-blue-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase px-2.5 py-1 rounded-full bg-[#EBF2FF] text-[#0F3D91]">
                {selected.category} Sign
              </span>
              <button onClick={() => setSelected(null)} className="p-1.5 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <div className="flex justify-center py-4 bg-[#F4F7FC] rounded-2xl mb-4">
              <TrafficSignSvg signId={selected.id} size={130} />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">{selected.name}</h2>
            <p className="text-xs font-semibold text-blue-700 mt-0.5">{selected.shape}</p>
            <p className="text-sm font-semibold text-slate-800 mt-3">{selected.meaning}</p>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{selected.explanation}</p>
            <div className="mt-4 p-3 rounded-xl bg-blue-50 text-xs text-slate-700">
              <strong className="text-[#0F3D91]">Example: </strong>
              {selected.example}
            </div>
            <p className="mt-3 text-xs font-semibold text-slate-500">{selected.legalRef}</p>
          </div>
        </div>
      )}
    </div>
  );
};

