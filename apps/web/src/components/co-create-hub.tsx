import { Button, ChatBox } from '@ia-pedago/ui';

const projectVersions = [
  { id: 'v1', author: 'Camille', date: '2024-05-20', note: 'Ajout d\'activités immersives' },
  { id: 'v2', author: 'Louis', date: '2024-05-24', note: 'Intégration quiz adaptatif' }
];

export function CoCreateHub() {
  return (
    <div className="grid gap-6 md:grid-cols-[280px_1fr]">
      <aside className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Projets partagés</h2>
          <Button variant="ghost">Nouveau</Button>
        </div>
        <ul className="space-y-3">
          {projectVersions.map((version) => (
            <li key={version.id} className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
              <p className="text-sm font-medium text-slate-200">Version {version.id}</p>
              <p className="text-xs text-slate-400">{version.note}</p>
              <p className="text-[10px] text-slate-500">Par {version.author} • {version.date}</p>
            </li>
          ))}
        </ul>
      </aside>
      <section className="flex flex-col gap-6 rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
        <header className="space-y-2">
          <h3 className="text-xl font-semibold">Suggestions IA</h3>
          <p className="text-xs text-slate-400">
            Toutes les modifications sont versionnées et nécessitent validation humaine selon les permissions RBAC.
          </p>
        </header>
        <ChatBox
          messages={[
            { id: '1', role: 'assistant', content: 'Proposons une activité ludifiée pour maintenir l\'engagement.' },
            { id: '2', role: 'user', content: 'Ajoute un défi collaboratif de 10 min.' }
          ]}
          onSend={async () => {}}
        />
      </section>
    </div>
  );
}
