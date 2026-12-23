import React, { useEffect, useState } from 'react';
import { Play, Pause, AlertTriangle, Hand } from 'lucide-react';
import { ModuleHeader } from '../components/ModuleHeader';

type SignalState = 'red' | 'yellow' | 'green';

const SIGNAL_INFO: Record<
  SignalState,
  {
    title: string;
    short: string;
    meaning: string;
    action: string;
    example: string;
    legal: string;
    badge: string;
    ring: string;
  }
> = {
  red: {
    title: 'RED Signal — STOP',
    short: 'Complete Halt',
    meaning: 'Stop completely behind the white stop line before the pedestrian zebra crossing.',
    action: 'Wait until the signal turns green. Do not inch forward onto the zebra crossing or jump the signal. Free left turn is allowed ONLY if no red left-arrow sign prohibits it and pedestrians are clear.',
    example: 'At a 4-way city junction, stop smoothly behind the white line when amber turns red so pedestrians can cross safely.',
    legal: 'MV Act 1988, Sec. 119 & 184 (Jumping red light: up to ₹5,000 fine)',
    badge: 'bg-rose-100 text-rose-700',
    ring: 'border-rose-300 bg-rose-50/70',
  },
  yellow: {
    title: 'YELLOW (AMBER) Signal — CAUTION / PREPARE TO STOP',
    short: 'Slow Down',
    meaning: 'The signal is about to change to red. Stop safely before the line unless you are already too close inside the junction.',
    action: 'Never accelerate to beat a yellow light — rushing leads to dangerous side-impact collisions. If you have already crossed the stop line, clear the intersection promptly.',
    example: 'Approaching a junction at 40 km/h when amber appears 25 m ahead — apply brakes gradually and stop behind the line.',
    legal: 'MV (Driving) Regulations 2017, Reg. 24',
    badge: 'bg-amber-100 text-amber-800',
    ring: 'border-amber-300 bg-amber-50/70',
  },
  green: {
    title: 'GREEN Signal — GO WITH CAUTION',
    short: 'Proceed Safely',
    meaning: 'You may proceed through the intersection, provided the way ahead is clear.',
    action: 'Before moving, glance left and right to ensure vehicles from the cross lane have cleared the junction and pedestrians have finished crossing. Obey directional arrow lights if present.',
    example: 'Even when the light turns green at a busy signal, wait 1–2 seconds for an ambulance or straggling cyclist to clear.',
    legal: 'MV (Driving) Regulations 2017, Reg. 24',
    badge: 'bg-emerald-100 text-emerald-700',
    ring: 'border-emerald-300 bg-emerald-50/70',
  },
};

export const TrafficSignalsPage: React.FC = () => {
  const [active, setActive] = useState<SignalState>('red');
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    const order: SignalState[] = ['red', 'green', 'yellow'];
    const timer = setInterval(() => {
      setActive((prev) => order[(order.indexOf(prev) + 1) % order.length]);
    }, 2800);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const current = SIGNAL_INFO[active];

  return (
    <div>
      <ModuleHeader
        moduleId="traffic-signals"
        badge="Visual Simulator • Reg. 24"
        title="Traffic Signals Learning Page"
        description="Interactive Red, Yellow, and Green traffic signal simulator with meanings, flashing light rules, pedestrian signals, and practical Indian intersection examples."
        route="/signals"
      />

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Interactive Simulator */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-blue-100 shadow-xs grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 flex flex-col items-center">
            {/* SVG Traffic Light Housing */}
            <div className="bg-slate-900 rounded-[2.5rem] p-5 border-4 border-slate-700 shadow-2xl flex flex-col gap-4">
              <button
                onClick={() => { setAutoPlay(false); setActive('red'); }}
                className={`w-24 h-24 rounded-full transition-all duration-300 border-4 border-slate-800 cursor-pointer ${
                  active === 'red'
                    ? 'bg-red-500 shadow-[0_0_40px_10px_rgba(239,68,68,0.65)] scale-105'
                    : 'bg-red-950 opacity-50 hover:opacity-75'
                }`}
                aria-label="Select red signal"
              />
              <button
                onClick={() => { setAutoPlay(false); setActive('yellow'); }}
                className={`w-24 h-24 rounded-full transition-all duration-300 border-4 border-slate-800 cursor-pointer ${
                  active === 'yellow'
                    ? 'bg-amber-400 shadow-[0_0_40px_10px_rgba(251,191,36,0.65)] scale-105'
                    : 'bg-amber-950 opacity-50 hover:opacity-75'
                }`}
                aria-label="Select yellow signal"
              />
              <button
                onClick={() => { setAutoPlay(false); setActive('green'); }}
                className={`w-24 h-24 rounded-full transition-all duration-300 border-4 border-slate-800 cursor-pointer ${
                  active === 'green'
                    ? 'bg-emerald-500 shadow-[0_0_40px_10px_rgba(16,185,129,0.65)] scale-105'
                    : 'bg-emerald-950 opacity-50 hover:opacity-75'
                }`}
                aria-label="Select green signal"
              />
            </div>

            <div className="mt-5 flex items-center gap-2">
              <button
                onClick={() => setAutoPlay(!autoPlay)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0F3D91] hover:bg-[#1648A8] text-white text-xs font-bold transition cursor-pointer"
              >
                {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {autoPlay ? 'Pause Cycle' : 'Auto-Cycle Lights'}
              </button>
            </div>
            <p className="text-[11px] text-slate-400 mt-2">Tap any light to inspect its rule.</p>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap gap-2">
              {(['red', 'yellow', 'green'] as SignalState[]).map((s) => (
                <button
                  key={s}
                  onClick={() => { setAutoPlay(false); setActive(s); }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition cursor-pointer ${
                    active === s
                      ? SIGNAL_INFO[s].ring + ' text-slate-900 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  {s} Light
                </button>
              ))}
            </div>

            <div className={`p-6 rounded-2xl border-2 ${current.ring}`}>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 ${current.badge}`}>
                {current.short}
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900">{current.title}</h2>
              <p className="mt-2 text-sm font-semibold text-slate-800">{current.meaning}</p>
              <p className="mt-3 text-sm text-slate-700 leading-relaxed">{current.action}</p>

              <div className="mt-4 p-4 rounded-xl bg-white/85 border border-slate-200/80">
                <p className="text-xs font-bold text-[#0F3D91] uppercase tracking-wider mb-1">
                  Practical Road Example
                </p>
                <p className="text-sm text-slate-700">{current.example}</p>
              </div>
              <p className="mt-3 text-xs font-semibold text-slate-600">{current.legal}</p>
            </div>
          </div>
        </div>

        {/* Special Signals Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-xs">
            <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center mb-3">
              <span className="w-4 h-4 rounded-full bg-rose-600 animate-pulse" />
            </div>
            <h3 className="font-bold text-slate-900">Flashing Red Signal</h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Treat exactly like a <strong>STOP sign</strong>. Come to a complete stop behind the line, check cross-traffic carefully, and proceed only when the intersection is clear.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-xs">
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center mb-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 animate-pulse" />
            </div>
            <h3 className="font-bold text-slate-900">Flashing Yellow (Amber)</h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Common late at night or at minor junctions. <strong>Slow down</strong>, look out for pedestrians and crossing vehicles, and proceed with extra caution.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-xs">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mb-3">
              <Hand className="w-5 h-5 text-[#0F3D91]" />
            </div>
            <h3 className="font-bold text-slate-900">Traffic Police Hand Signals</h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              A uniformed traffic officer’s manual instruction <strong>ALWAYS overrides</strong> automatic traffic lights (Sec. 119 & 179, MV Act).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

