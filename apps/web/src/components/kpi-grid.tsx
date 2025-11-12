import { KpiCard } from '@ia-pedago/ui';

const demoKpis = [
  {
    title: 'Temps gagné',
    value: '+42%',
    description: 'Automatisation IA des corrections'
  },
  {
    title: 'Satisfaction apprenants',
    value: '4.6/5',
    description: 'Feedback IA + validation humaine'
  },
  {
    title: 'Risque décroissance',
    value: '-18%',
    description: 'Alertes précoces sur cohortes'
  }
];

export function KpiGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {demoKpis.map((kpi) => (
        <KpiCard key={kpi.title} {...kpi} />
      ))}
    </div>
  );
}
