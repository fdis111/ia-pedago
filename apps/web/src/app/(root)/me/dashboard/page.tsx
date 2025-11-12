const modules = [
  { title: 'Introduction Storytelling', progress: 100 },
  { title: 'Narration visuelle', progress: 60 },
  { title: 'Projet final', progress: 20 }
];

export default function LearnerDashboard() {
  return (
    <div className="space-y-8 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Mon parcours</h1>
        <p className="text-slate-300">Suivez votre progression, vos feedbacks et vos badges.</p>
      </header>
      <section className="grid gap-4 md:grid-cols-2">
        {modules.map((module) => (
          <article key={module.title} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
            <h2 className="text-lg font-semibold">{module.title}</h2>
            <div className="mt-4 h-2 w-full rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-primary" style={{ width: `${module.progress}%` }} />
            </div>
            <p className="mt-2 text-sm text-slate-300">Progression : {module.progress}%</p>
          </article>
        ))}
      </section>
    </div>
  );
}
