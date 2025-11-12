import { AlertList as AlertListUi } from '@ia-pedago/ui';

const alerts = [
  {
    id: '1',
    severity: 'moyenne',
    kind: 'learner-risk',
    title: 'Baisse de 20% pour Alice Dupont',
    description: 'Proposez un coaching personnalisé et une session tutorale IA.',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    severity: 'haute',
    kind: 'content-validation',
    title: 'Validation humaine requise',
    description: 'Storyboard IA "DataViz" en attente de validation.',
    createdAt: new Date().toISOString()
  }
];

export function AlertList() {
  return <AlertListUi alerts={alerts} />;
}
