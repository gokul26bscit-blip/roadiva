import React, { useState } from 'react';
import { Gauge, AlertCircle, CarFront, ArrowRightLeft, ParkingSquare, Ruler } from 'lucide-react';
import { ModuleHeader } from '../components/ModuleHeader';
import { SPEED_LIMIT_MATRIX } from '../data/trafficRules';

type RoadKey = 'expressway' | 'fourLaneNH' | 'municipal' | 'other';

const ROAD_LABELS: Record<RoadKey, string> = {
  expressway: 'Access-Controlled Expressway',
  fourLaneNH: '4-Lane+ Divided National Highway',
  municipal: 'Road Within Municipal Limits',
  other: 'Other Roads',
};

export const SpeedParkingPage: React.FC = () => {
  const [vehicleKey, setVehicleKey] = useState('car');
  const [roadKey, setRoadKey] = useState<RoadKey>('fourLaneNH');

  const selectedRow = SPEED_LIMIT_MATRIX.find((r) => r.key === vehicleKey) || SPEED_LIMIT_MATRIX[0];
  const lookupValue = selectedRow[roadKey];

  return (
    <div>
      <ModuleHeader
        moduleId="speed-parking"
        badge="MoRTH S.O. 1522(E) • Regulations 14 & 22"
        title="Speed Limits, Overtaking, Parking & Safe Distance"
        description="Speed limits strictly depend on both road type and vehicle category. Explore the official MoRTH speed limit table, overtaking rules, lane discipline, parking bans, and safe distance guidelines."
        route="/speed-parking"
      />

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Interactive Speed Limit Lookup */}
        <section className="bg-gradient-to-br from-[#0F3D91] to-[#2563EB] text-white rounded-3xl p-6 md:p-8 shadow-md">
          <div className="flex items-center gap-2 mb-4">
            <Gauge className="w-5 h-5 text-blue-200" />
            <h2 className="text-xl font-extrabold">Interactive Speed Limit Checker</h2>
          </div>
          <div className="grid md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5">
              <label className="block text-xs font-bold text-blue-100 mb-1.5">Select Vehicle Category</label>
              <select
                value={vehicleKey}
                onChange={(e) => setVehicleKey(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white text-slate-900 text-sm font-semibold outline-none"
              >
                {SPEED_LIMIT_MATRIX.map((r) => (
                  <option key={r.key} value={r.key}>{r.vehicleClass}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-4">
              <label className="block text-xs font-bold text-blue-100 mb-1.5">Select Road Type</label>
              <select
                value={roadKey}
                onChange={(e) => setRoadKey(e.target.value as RoadKey)}
                className="w-full px-4 py-3 rounded-xl bg-white text-slate-900 text-sm font-semibold outline-none"
              >
                {(Object.keys(ROAD_LABELS) as RoadKey[]).map((k) => (
                  <option key={k} value={k}>{ROAD_LABELS[k]}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-3 bg-white/15 border border-white/25 rounded-2xl p-3.5 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-100">Max Ceiling</p>
              <p className="text-2xl font-extrabold mt-0.5">{lookupValue}</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-blue-100 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
            <span>
              <strong>Important Legal Note:</strong> Speed limits always depend on the road and vehicle class. State governments/local authorities can enforce <strong>lower</strong> limits via posted signboards (which override national defaults). MoRTH 2018 grants a <strong>&lt;5% tolerance margin</strong> against radar error.
            </span>
          </p>
        </section>

        {/* Full MoRTH Speed Limits Table */}
        <section className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs overflow-x-auto">
          <h2 className="text-xl font-extrabold text-slate-900 mb-4">Official Maximum Speed Limits (MoRTH S.O. 1522(E), April 2018)</h2>
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[680px]">
            <thead>
              <tr className="bg-[#EBF2FF] text-[#0F3D91]">
                <th className="py-3 px-4 rounded-tl-xl font-bold">Vehicle Class</th>
                <th className="py-3 px-3 text-center font-bold">Expressway</th>
                <th className="py-3 px-3 text-center font-bold">4-Lane+ NH</th>
                <th className="py-3 px-3 text-center font-bold">Municipal Limits</th>
                <th className="py-3 px-3 rounded-tr-xl text-center font-bold">Other Roads</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {SPEED_LIMIT_MATRIX.map((row) => (
                <tr key={row.key} className="hover:bg-blue-50/40">
                  <td className="py-3 px-4">
                    <p className="font-bold text-slate-900">{row.vehicleClass}</p>
                    <p className="text-[11px] text-slate-500">{row.note}</p>
                  </td>
                  <td className="py-3 px-3 text-center font-bold text-[#0F3D91]">{row.expressway}</td>
                  <td className="py-3 px-3 text-center font-semibold">{row.fourLaneNH}</td>
                  <td className="py-3 px-3 text-center font-semibold">{row.municipal}</td>
                  <td className="py-3 px-3 text-center font-semibold">{row.other}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Overtaking, Parking, Safe Distance Cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          <section className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs space-y-3">
            <span className="inline-flex p-2.5 rounded-xl bg-blue-50 text-[#0F3D91]"><ArrowRightLeft className="w-5 h-5" /></span>
            <h2 className="text-lg font-extrabold text-slate-900">Overtaking Rules (Reg. 14)</h2>
            <ul className="space-y-2 text-xs text-slate-700 leading-relaxed list-disc pl-4">
              <li>Always overtake from the <strong>RIGHT side</strong> unless traffic is in separate marked lanes or the vehicle ahead signals a right turn.</li>
              <li>Strictly prohibited on sharp bends, hill crests, inside tunnels, on bridges, and at railway level crossings.</li>
              <li>Using a right-turn indicator to tell a vehicle behind you it is safe to pass is <strong>illegal</strong>.</li>
              <li>The vehicle being overtaken <strong>must NOT speed up</strong>.</li>
            </ul>
          </section>

          <section className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs space-y-3">
            <span className="inline-flex p-2.5 rounded-xl bg-indigo-50 text-indigo-700"><ParkingSquare className="w-5 h-5" /></span>
            <h2 className="text-lg font-extrabold text-slate-900">Stopping & Parking (Reg. 22)</h2>
            <ul className="space-y-2 text-xs text-slate-700 leading-relaxed list-disc pl-4">
              <li>Stopping for <strong>more than 3 minutes</strong> legally counts as parking (Reg. 2).</li>
              <li><strong>No Stopping:</strong> On or within <strong>5 m</strong> before a zebra crossing, traffic light, STOP, or Give Way sign.</li>
              <li><strong>No Parking:</strong> Within <strong>50 m</strong> of an intersection edge, on footpaths, near hospital/school gates, continuous yellow kerb lines, or on main roads with speed limit ≥50 km/h.</li>
              <li>Never double-park or block fire hydrants / property entrances.</li>
            </ul>
          </section>

          <section className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs space-y-3">
            <span className="inline-flex p-2.5 rounded-xl bg-emerald-50 text-emerald-700"><Ruler className="w-5 h-5" /></span>
            <h2 className="text-lg font-extrabold text-slate-900">Safe Distance Rules</h2>
            <ul className="space-y-2 text-xs text-slate-700 leading-relaxed list-disc pl-4">
              <li><strong>2-Second Rule:</strong> Keep at least a 2-second gap behind the vehicle ahead in dry weather (4 seconds in rain/fog).</li>
              <li><strong>Emergency Vehicles:</strong> Maintain at least <strong>50 metres</strong> behind ambulances/fire engines operating sirens.</li>
              <li><strong>Breakdowns:</strong> Place a reflective warning triangle at least <strong>50 metres</strong> behind your vehicle on highways.</li>
              <li><strong>Towing:</strong> Maximum allowable gap between towing and towed vehicle is <strong>5 metres</strong>.</li>
            </ul>
          </section>
        </div>

        {/* Quick Lane Discipline Strip */}
        <div className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs flex flex-col md:flex-row items-start md:items-center gap-4">
          <span className="p-3 rounded-2xl bg-sky-50 text-[#0F3D91] shrink-0"><CarFront className="w-6 h-6" /></span>
          <div>
            <h3 className="font-extrabold text-slate-900">Golden Rule of Lane Discipline</h3>
            <p className="text-sm text-slate-600 mt-1">
              Left lane = heavy/slow vehicles & merging traffic. Middle lane = steady cruising speed. Rightmost lane = <strong>overtaking only</strong> — signal and move back left once clear.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

