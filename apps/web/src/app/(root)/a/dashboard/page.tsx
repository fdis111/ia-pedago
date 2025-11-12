import { KpiGrid } from '@/components/kpi-grid';
import { LearnerAnalytics } from '@/components/learner-analytics';

export default function AdminDashboard() {
  return (
    <div className="space-y-10 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Tableau institutionnel</h1>
        <p className="text-slate-300">
          KPIs macro : réussite, abandon, satisfaction, coûts IA, adoption LMS.
        </p>
      </header>
      <KpiGrid />
      <LearnerAnalytics />
    </div>
  );
}
