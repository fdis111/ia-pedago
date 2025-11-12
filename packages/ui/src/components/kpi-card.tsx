import { cn } from '../utils/cn';

type KpiCardProps = {
  title: string;
  value: string;
  description: string;
};

export function KpiCard({ title, value, description }: KpiCardProps) {
  return (
    <article className={cn('rounded-2xl border border-slate-800 bg-slate-950/60 p-6 shadow-lg shadow-slate-950/30')}>
      <header className="flex items-center justify-between">
        <h3 className="text-sm uppercase text-slate-400">{title}</h3>
        <span className="text-xs text-slate-500">Tenant-wide</span>
      </header>
      <p className="mt-4 text-3xl font-semibold text-primary-foreground">{value}</p>
      <p className="mt-2 text-sm text-slate-300">{description}</p>
    </article>
  );
}
