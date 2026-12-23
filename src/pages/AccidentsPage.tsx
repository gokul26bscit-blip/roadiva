import React from 'react';
import { PhoneCall, ShieldCheck, HeartPulse, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { ModuleHeader } from '../components/ModuleHeader';
import { EMERGENCY_HELPLINES } from '../data/legalData';

export const AccidentsPage: React.FC = () => {
  return (
    <div>
      <ModuleHeader
        moduleId="accident-awareness"
        badge="Section 134A • Good Samaritan Protection"
        title="Road Accident Awareness & Emergency Response"
        description="Learn how to prevent crashes, respond calmly during the Golden Hour, exercise your legal rights as a Good Samaritan, and dial official Indian emergency helplines."
        route="/accidents"
      />

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Tap-to-call Helplines */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <PhoneCall className="w-5 h-5 text-rose-600" />
            <h2 className="text-xl font-extrabold text-slate-900">Official Indian Emergency Helplines (Tap to Call)</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {EMERGENCY_HELPLINES.map((h) => (
              <a
                key={h.number}
                href={`tel:${h.number}`}
                className="bg-white rounded-2xl p-4 border-2 border-rose-100 hover:border-rose-400 hover:shadow-md transition text-center flex flex-col items-center justify-between"
              >
                <span className="text-2xl font-extrabold text-rose-600">{h.number}</span>
                <span className="text-xs font-bold text-slate-900 mt-1">{h.label}</span>
                <span className="text-[10px] text-slate-500 mt-1 leading-snug">{h.detail}</span>
              </a>
            ))}
          </div>
        </section>

        {/* Good Samaritan Sec 134A */}
        <section className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-3xl p-6 md:p-8 shadow-md">
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck className="w-6 h-6 text-emerald-200" />
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-100">
              Motor Vehicles (Amendment) Act, 2019 — Section 134A
            </span>
          </div>
          <h2 className="text-2xl font-extrabold">Your Legal Rights as a Good Samaritan</h2>
          <p className="text-sm text-emerald-50 mt-2 max-w-3xl leading-relaxed">
            A “Good Samaritan” is anyone who voluntarily, in good faith, and without expectation of payment helps a road accident victim or transports them to a hospital.
          </p>
          <div className="mt-5 grid sm:grid-cols-3 gap-4">
            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 text-xs">
              <p className="font-extrabold text-sm mb-1">No Civil or Criminal Liability</p>
              <p className="text-emerald-50 leading-relaxed">Protected against legal liability for unintended injury or death while rendering emergency care in good faith.</p>
            </div>
            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 text-xs">
              <p className="font-extrabold text-sm mb-1">No Police Harassment</p>
              <p className="text-emerald-50 leading-relaxed">You cannot be detained, forced to reveal personal identity unnecessarily, or compelled to make repeated station visits.</p>
            </div>
            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 text-xs">
              <p className="font-extrabold text-sm mb-1">No Hospital Fee Pressure</p>
              <p className="text-emerald-50 leading-relaxed">Hospitals cannot force a Good Samaritan to pay admission deposits or treatment bills for the victim.</p>
            </div>
          </div>
        </section>

        {/* Golden Hour Steps + Prevention */}
        <div className="grid lg:grid-cols-2 gap-6">
          <section className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <HeartPulse className="w-5 h-5 text-rose-600" />
              <h2 className="text-xl font-extrabold text-slate-900">Golden Hour Emergency Steps</h2>
            </div>
            <ol className="space-y-3 text-sm text-slate-700">
              {[
                { t: 'Ensure Scene Safety First', d: 'Park safely off the lane, turn on hazard lights, and place a warning triangle 50 m behind to prevent secondary crashes.' },
                { t: 'Call 112 / 108 Immediately', d: 'Share exact location/landmark, highway km marker, number of injured persons, and any fire or trapped occupants.' },
                { t: 'Do Not Move Severely Injured Victims', d: 'Avoid pulling out victims with suspected neck/spine injuries unless there is immediate danger like vehicle fire.' },
                { t: 'Control Heavy Bleeding', d: 'Apply gentle direct pressure with clean cloth. Keep the victim calm, warm, and do NOT force water/food if unconscious.' },
                { t: 'Clear Way for Emergency Vehicles', d: 'Direct bystanders safely and guide ambulance personnel straight to the scene.' },
              ].map((s, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#0F3D91] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-bold text-slate-900">{s.t}</p>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <h2 className="text-xl font-extrabold text-slate-900">Accident Prevention Checklist</h2>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {[
                'Never drive after consuming alcohol or drowsy medication.',
                'Always check tyre pressure, brakes, lights, and wipers before highway trips.',
                'Eliminate mobile distractions — pull over to check maps or take calls.',
                'Wear ISI-marked helmets (rider + pillion) and fasten all seat belts.',
                'Reduce speed by 25–30% during rain, fog, or night driving on unlit roads.',
                'Maintain the 2-second following gap (4 seconds in poor weather).',
                'Take a 15-minute rest break every 2 hours to prevent microsleep.',
              ].map((tip, i) => (
                <li key={i} className="flex items-start gap-2 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

