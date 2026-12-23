import React, { useMemo, useState } from 'react';
import { ChevronDown, HelpCircle, Search, Scale } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faqs';

const FAQ_CATS = ['All', 'Licences', 'Documents', 'Penalties & Challans', 'Road Safety', 'Driving Rules', 'Emergencies'];

export const FaqsPage: React.FC = () => {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((f) => {
      if (cat !== 'All' && f.category !== cat) return false;
      if (!q) return true;
      return `${f.question} ${f.answer} ${f.legalRef}`.toLowerCase().includes(q);
    });
  }, [cat, query]);

  return (
    <div>
      <div className="bg-gradient-to-br from-[#0F3D91] via-[#1648A8] to-[#2563EB] text-white">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            18 Verified Answers
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold">Frequently Asked Questions</h1>
          <p className="text-sm md:text-base text-blue-100 mt-2 max-w-2xl">
            Short, clear, and accurate answers to common Indian traffic rule doubts — backed by legal references.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <div className="bg-white rounded-2xl p-3 border border-blue-100 shadow-xs space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search common doubts (e.g. DigiLocker, helmet, 16-year-old, challan)..."
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#F4F7FC] border border-blue-100 text-sm outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FAQ_CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  cat === c ? 'bg-[#0F3D91] text-white' : 'bg-[#F4F7FC] text-slate-600 hover:bg-[#EBF2FF]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filtered.map((item) => {
            const open = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-blue-100 shadow-xs overflow-hidden"
              >
                <button
                  onClick={() => setOpenId(open ? null : item.id)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-blue-50/40 transition cursor-pointer"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                      {item.category}
                    </span>
                    <h2 className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                      {item.question}
                    </h2>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#0F3D91] shrink-0 transition-transform ${
                      open ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {open && (
                  <div className="px-5 pb-5 pt-1 text-sm text-slate-700 leading-relaxed border-t border-slate-100">
                    <p>{item.answer}</p>
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F3D91] bg-[#EBF2FF] px-3 py-1 rounded-full">
                      <Scale className="w-3.5 h-3.5" />
                      {item.legalRef}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

