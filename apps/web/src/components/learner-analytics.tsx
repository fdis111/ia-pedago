'use client';

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Button } from '@ia-pedago/ui';

const progressData = [
  { name: 'S1', progression: 68 },
  { name: 'S2', progression: 74 },
  { name: 'S3', progression: 79 },
  { name: 'S4', progression: 72 },
  { name: 'S5', progression: 86 }
];

export function LearnerAnalytics() {
  return (
    <section className="space-y-6">
      <header className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-semibold">Analytics apprenants</h2>
          <p className="text-sm text-slate-300">KPIs pédagogiques exportables (PDF/CSV).</p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost">Exporter CSV</Button>
          <Button>Exporter PDF</Button>
        </div>
      </header>
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={progressData}>
            <defs>
              <linearGradient id="colorProgression" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="name" stroke="#64748b" />
            <YAxis stroke="#64748b" domain={[0, 100]} />
            <Tooltip contentStyle={{ background: '#0f172a', borderRadius: 12, border: '1px solid #1f2937' }} />
            <Area type="monotone" dataKey="progression" stroke="#38bdf8" fillOpacity={1} fill="url(#colorProgression)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
