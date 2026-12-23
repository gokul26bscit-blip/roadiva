import React from 'react';
import { ExternalLink, CheckCircle2, Clock, UserCheck, RefreshCw, AlertCircle } from 'lucide-react';
import { ModuleHeader } from '../components/ModuleHeader';
import { OFFICIAL_SOURCES } from '../types';

export const DrivingLicencePage: React.FC = () => {
  return (
    <div>
      <ModuleHeader
        moduleId="driving-licence"
        badge="Section 3, 4 & 15 • Parivahan Sarathi"
        title="Indian Driving Licence Guide"
        description="Understand age eligibility, Learner’s Licence rules, Permanent DL validity slabs, renewal timelines, Form 1A medical certificates, and how to apply online on the official Sarathi portal."
        route="/driving-licence"
      />

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Age Eligibility Cards */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <UserCheck className="w-5 h-5 text-[#0F3D91]" />
            <h2 className="text-xl font-extrabold text-slate-900">Minimum Age Eligibility (Section 4, MV Act)</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
              <span className="inline-block px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-extrabold mb-3">
                16 Years
              </span>
              <h3 className="text-lg font-extrabold text-slate-900">Motorcycle Without Gear (≤50cc)</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Applies strictly to gearless motorcycles/mopeds with engine capacity up to <strong>50cc</strong>. Written consent from a parent or legal guardian is mandatory.
              </p>
              <p className="text-[11px] text-amber-700 bg-amber-50 rounded-xl p-2.5 mt-3 font-medium">
                Note: Most modern scooters are 100cc–125cc — those require turning 18.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border-2 border-blue-300 shadow-sm">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-[#0F3D91] text-xs font-extrabold mb-3">
                18 Years
              </span>
              <h3 className="text-lg font-extrabold text-slate-900">MCWG & Light Motor Vehicles (LMV)</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Standard eligibility for geared motorcycles (<strong>MCWG</strong>), scooters above 50cc, and private cars/jeeps (<strong>LMV</strong>).
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-extrabold mb-3">
                20 Years
              </span>
              <h3 className="text-lg font-extrabold text-slate-900">Transport / Commercial Vehicles</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                For taxis, buses, and heavy goods vehicles. Applicants must typically hold an LMV licence for at least <strong>1 year</strong> beforehand.
              </p>
            </div>
          </div>
        </section>

        {/* Learner Licence vs Permanent DL */}
        <div className="grid lg:grid-cols-2 gap-6">
          <section className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-extrabold text-slate-900">Learner’s Licence (LL)</h2>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />Valid for exactly <strong>6 months</strong> from the date of issue.</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" /><strong>Non-renewable:</strong> If it expires before passing the permanent DL test, you must apply fresh and retake the LL test.</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />Wait period: Apply for a Permanent DL after <strong>30 days</strong> of holding an active LL.</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />Must display a red <strong>“L”</strong> plate front & rear and be accompanied by a licensed instructor/driver (for LMV).</li>
            </ul>
          </section>

          <section className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs">
            <div className="flex items-center gap-2 mb-3">
              <RefreshCw className="w-5 h-5 text-emerald-600" />
              <h2 className="text-xl font-extrabold text-slate-900">Renewal Rules & Grace Period</h2>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />You can apply up to <strong>1 year before</strong> the expiry date.</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" /><strong>30-day grace period</strong> after expiry to renew without extra penalties or re-tests.</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" /><strong>Form 1A Medical Certificate</strong> (signed by a registered government doctor) is mandatory for private DL holders aged <strong>50+</strong> and all transport drivers.</li>
            </ul>
            <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>Driving with an expired licence after the grace period is treated as driving without a valid licence (Sec. 181).</span>
            </div>
          </section>
        </div>

        {/* Validity Slabs Table */}
        <section className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs overflow-x-auto">
          <h2 className="text-xl font-extrabold text-slate-900 mb-4">Permanent Driving Licence Validity Slabs</h2>
          <table className="w-full text-left text-sm border-collapse min-w-[560px]">
            <thead>
              <tr className="bg-[#EBF2FF] text-[#0F3D91]">
                <th className="py-3 px-4 rounded-tl-xl font-bold">Licence Holder Category / Age</th>
                <th className="py-3 px-4 rounded-tr-xl font-bold">Validity Period</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="py-3 px-4 font-medium">Non-Transport (Private) — Under 30 years</td><td className="py-3 px-4">20 years OR until turning 40 (whichever is earlier)</td></tr>
              <tr><td className="py-3 px-4 font-medium">Non-Transport (Private) — Age 30 to 50 years</td><td className="py-3 px-4">10 years</td></tr>
              <tr><td className="py-3 px-4 font-medium">Non-Transport (Private) — Age 50 to 55 years</td><td className="py-3 px-4">Until turning 60 years old</td></tr>
              <tr><td className="py-3 px-4 font-medium">Non-Transport (Private) — Age 55+ years</td><td className="py-3 px-4">5 years at a time</td></tr>
              <tr><td className="py-3 px-4 font-medium">Transport / Commercial DL</td><td className="py-3 px-4">3 years (with medical fitness certificate)</td></tr>
            </tbody>
          </table>
        </section>

        {/* How to Apply Steps */}
        <section className="bg-gradient-to-br from-[#0F3D91] to-[#2563EB] text-white rounded-3xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl font-extrabold">How to Apply Online (Official Parivahan Sarathi)</h2>
              <p className="text-xs text-blue-100 mt-1">All learner licences, permanent DLs, and renewals run centrally via MoRTH.</p>
            </div>
            <a
              href={OFFICIAL_SOURCES.sarathi}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#0F3D91] text-sm font-bold hover:bg-blue-50 transition shrink-0 w-fit"
            >
              Visit sarathi.parivahan.gov.in
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { step: '1', title: 'Select State/UT', desc: 'Open Sarathi portal and choose your respective state transport department.' },
              { step: '2', title: 'Fill Application', desc: 'Select Learner’s Licence, New DL, or Renewal and upload ID/age/address proofs.' },
              { step: '3', title: 'Pay Fee & Book Slot', desc: 'Pay prescribed government fee online and pick your RTO test slot (or Aadhaar e-KYC).' },
              { step: '4', title: 'Pass Test & Download', desc: 'Clear the rules/driving test. Your DL syncs directly to DigiLocker & mParivahan.' },
            ].map((s) => (
              <div key={s.step} className="bg-white/10 border border-white/20 rounded-2xl p-4">
                <span className="inline-flex w-7 h-7 rounded-full bg-white text-[#0F3D91] font-extrabold text-xs items-center justify-center mb-2">
                  {s.step}
                </span>
                <h3 className="font-bold text-sm">{s.title}</h3>
                <p className="text-xs text-blue-100 mt-1 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

