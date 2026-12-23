import React, { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, ExternalLink, Search, Scale } from 'lucide-react';
import { LEGAL_PROVISIONS } from '../data/legalData';
import { useApp } from '../context/AppContext';

const CATEGORIES = ['All', 'Licences', 'Safety', 'Driving Rules', 'Penalties', 'Documents', 'Emergency'];

export const QuickReferencePage: React.FC = () => {
  const { learning, toggleSavedRule } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LEGAL_PROVISIONS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (!q) return true;
      return `${p.title} ${p.section} ${p.act} ${p.summary} ${p.plainEnglish} ${p.penalty || ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, category]);

  return (
    <div>
      <div className="bg-gradient-to-br from-[#0F3D91] via-[#1648A8] to-[#2563EB] text-white">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-3">
            <Scale className="w-3.5 h-3.5" />
            Concise Legal Lookup
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold">Quick Legal Reference</h1>
          <p className="text-sm md:text-base text-blue-100 mt-2 max-w-2xl">
            Search Indian traffic rules by topic or section number. Every card pairs a plain-English summary with the exact legal provision and official government source.
          </p>

          <div className="mt-6 max-w-xl relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search section (e.g. 134A, 184, Rule 139) or topic (helmet, parking)..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white text-slate-900 text-sm outline-none shadow-lg"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                category === c
                  ? 'bg-[#0F3D91] text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-blue-100 hover:bg-[#EBF2FF]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const saved = learning.savedRuleIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="bg-white rounded-3xl p-5 border border-blue-100 shadow-xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EBF2FF] text-[#0F3D91] text-[11px] font-extrabold">
                        {item.section}
                      </span>
                      <span className="ml-2 text-[10px] font-semibold text-slate-400 uppercase">{item.category}</span>
                    </div>
                    <button
                      onClick={() => toggleSavedRule(item.id)}
                      className="text-slate-400 hover:text-[#0F3D91] cursor-pointer"
                      aria-label="Bookmark rule"
                    >
                      {saved ? <BookmarkCheck className="w-5 h-5 text-[#0F3D91]" /> : <Bookmark className="w-5 h-5" />}
                    </button>
                  </div>
                  <h2 className="text-base font-extrabold text-slate-900">{item.title}</h2>
                  <p className="text-[11px] font-medium text-blue-700 mt-0.5">{item.act}</p>
                  <p className="text-xs text-slate-700 mt-2.5 font-semibold leading-relaxed">{item.summary}</p>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.plainEnglish}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                  {item.penalty && (
                    <p className="text-[11px] font-bold text-rose-700 bg-rose-50 px-2.5 py-1.5 rounded-lg">
                      Penalty: {item.penalty}
                    </p>
                  )}
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F3D91] hover:underline"
                  >
                    Official Source: {item.sourceName}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 bg-white rounded-3xl border border-blue-100 text-sm text-slate-500">
            No legal provisions match your search.
          </div>
        )}
      </div>
    </div>
  );
};

