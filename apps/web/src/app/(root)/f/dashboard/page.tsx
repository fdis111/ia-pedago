import { KpiGrid } from '@/components/kpi-grid';
import { AlertList } from '@/components/alert-list';

export default function FormateurDashboard() {
  return (
    <section className="space-y-12 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Tableau de bord formateur</h1>
        <p className="text-slate-300">Visualisez l&apos;impact de l&apos;IA sur vos cohortes et vos contenus.</p>
      </header>
      <KpiGrid />
      <AlertList />
    </section>
  );
}
