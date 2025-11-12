const integrations = [
  { name: 'Moodle', status: 'connecté', lastSync: '2024-05-25 08:42' },
  { name: 'Canvas', status: 'en attente', lastSync: '-' }
];

export default function AdminSystemPage() {
  return (
    <div className="space-y-8 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Administration système</h1>
        <p className="text-slate-300">
          Configurez les connecteurs LMS, surveillez les coûts IA et auditez les journaux.
        </p>
      </header>
      <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/60 p-6">
        <h2 className="text-xl font-semibold">Connecteurs LMS</h2>
        <ul className="space-y-3 text-sm text-slate-200">
          {integrations.map((integration) => (
            <li key={integration.name} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <div>
                <p className="font-medium">{integration.name}</p>
                <p className="text-xs text-slate-400">Dernière synchro : {integration.lastSync}</p>
              </div>
              <span className="text-xs uppercase text-emerald-400">{integration.status}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
