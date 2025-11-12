import { AlertTriangle, ShieldQuestion, UserCheck } from 'lucide-react';
import { cn } from '../utils/cn';

type Alert = {
  id: string;
  severity: 'faible' | 'moyenne' | 'haute';
  kind: string;
  title: string;
  description: string;
  createdAt: string;
};

type AlertListProps = {
  alerts: Alert[];
};

const severityStyles: Record<Alert['severity'], string> = {
  faible: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200',
  moyenne: 'border-amber-500/30 bg-amber-500/10 text-amber-200',
  haute: 'border-rose-500/30 bg-rose-500/10 text-rose-200'
};

export function AlertList({ alerts }: AlertListProps) {
  return (
    <section className="space-y-4">
      <header className="flex items-center gap-2">
        <AlertTriangle className="h-5 w-5 text-amber-400" />
        <h2 className="text-lg font-semibold">Alertes et recommandations</h2>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {alerts.map((alert) => (
          <article
            key={alert.id}
            className={cn(
              'rounded-2xl border p-5 shadow-inner transition hover:shadow-lg',
              severityStyles[alert.severity]
            )}
          >
            <header className="flex items-center justify-between">
              <span className="text-sm uppercase tracking-wide">{alert.kind}</span>
              <time className="text-xs opacity-70">{new Date(alert.createdAt).toLocaleString()}</time>
            </header>
            <h3 className="mt-3 text-xl font-semibold text-white">{alert.title}</h3>
            <p className="mt-2 text-sm text-white/80">{alert.description}</p>
            <footer className="mt-4 flex gap-2 text-xs text-white/70">
              <UserCheck className="h-4 w-4" />
              Validation humaine requise
            </footer>
          </article>
        ))}
      </div>
      <footer className="text-xs text-slate-400">
        <ShieldQuestion className="mr-2 inline h-4 w-4" />
        Les actions IA sont journalisées et auditables par tenant.
      </footer>
    </section>
  );
}
