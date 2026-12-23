import React from 'react';
import { CheckCircle2, ShieldCheck, XCircle, Scale } from 'lucide-react';
import { ModuleHeader } from '../components/ModuleHeader';
import { SAFETY_TOPICS } from '../data/trafficRules';

export const RoadSafetyPage: React.FC = () => {
  return (
    <div>
      <ModuleHeader
        moduleId="road-safety"
        badge="Road Safety Awareness • Save Lives"
        title="Road Safety Awareness Module"
        description="Practical guidance on helmet standards, seat belt importance, child restraints, pedestrian crossings, defensive driving, and responsible road behaviour under Indian law."
        route="/road-safety"
      />

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {SAFETY_TOPICS.map((topic) => (
          <section key={topic.id} className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                {topic.badge}
              </span>
              <span className="text-xs font-semibold text-[#0F3D91] flex items-center gap-1">
                <Scale className="w-3.5 h-3.5" />
                {topic.legalRef}
              </span>
            </div>

            <h2 className="text-xl font-extrabold text-slate-900">{topic.title}</h2>
            <p className="text-sm text-slate-600 mt-1">{topic.summary}</p>

            <div className="mt-4 space-y-2">
              {topic.keyPoints.map((kp, i) => (
                <p key={i} className="text-sm text-slate-700 flex items-start gap-2 leading-relaxed">
                  <span className="w-2 h-2 rounded-full bg-[#2563EB] mt-2 shrink-0" />
                  <span>{kp}</span>
                </p>
              ))}
            </div>

            <div className="mt-5 grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-2">
                  Do’s
                </h3>
                <ul className="space-y-1.5 text-xs text-emerald-950">
                  {topic.dos.map((d, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-rose-50/70 border border-rose-200 p-4">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-rose-800 mb-2">
                  Don’ts
                </h3>
                <ul className="space-y-1.5 text-xs text-rose-950">
                  {topic.donts.map((d, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

