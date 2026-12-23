import React from 'react';
import { Bookmark, BookmarkCheck, CheckCircle2, Scale, AlertCircle } from 'lucide-react';
import { ModuleHeader } from '../components/ModuleHeader';
import { TRAFFIC_RULES } from '../data/trafficRules';
import { useApp } from '../context/AppContext';

export const TrafficRulesPage: React.FC = () => {
  const { learning, toggleSavedRule } = useApp();

  return (
    <div>
      <ModuleHeader
        moduleId="traffic-rules"
        badge="Core Module • MV Act & Driving Regulations 2017"
        title="Basic Indian Traffic Rules"
        description="Essential road discipline, lane discipline, speed limits, pedestrian safety, and traffic signal rules explained in clear, simple English with everyday Indian road examples."
        route="/traffic-rules"
      />

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-5">
        {TRAFFIC_RULES.map((rule, idx) => {
          const saved = learning.savedRuleIds.includes(rule.id);
          return (
            <article
              key={rule.id}
              className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs hover:shadow-sm transition"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#0F3D91] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                      {rule.category}
                    </span>
                    <h2 className="text-xl font-extrabold text-slate-900">{rule.title}</h2>
                    <p className="text-sm text-slate-600 mt-1">{rule.summary}</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleSavedRule(rule.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition shrink-0 cursor-pointer ${
                    saved
                      ? 'bg-[#EBF2FF] border-blue-300 text-[#0F3D91]'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300'
                  }`}
                >
                  {saved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                  {saved ? 'Saved' : 'Save Rule'}
                </button>
              </div>

              <div className="mt-5 grid md:grid-cols-12 gap-5">
                <div className="md:col-span-7 space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Simple Explanation</h3>
                  {rule.explanation.map((p, i) => (
                    <p key={i} className="text-sm text-slate-700 leading-relaxed flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{p}</span>
                    </p>
                  ))}
                </div>

                <div className="md:col-span-5 bg-[#F4F7FC] rounded-2xl p-4 border border-blue-100/70 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3D91]">Practical Indian Road Examples</h3>
                  <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                    {rule.examples.map((ex, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 border-t border-blue-100 space-y-1.5 text-xs">
                    <p className="flex items-center gap-1.5 text-[#0F3D91] font-semibold">
                      <Scale className="w-3.5 h-3.5 shrink-0" />
                      {rule.legalRef}
                    </p>
                    {rule.penalty && (
                      <p className="flex items-start gap-1.5 text-rose-700 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{rule.penalty}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

