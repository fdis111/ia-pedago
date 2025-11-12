const strengths = ['Narration visuelle', 'Structuration d\'histoire'];
const improvements = ['Gestion du temps', 'Alignement compétences'];

export default function ProfilePage() {
  return (
    <div className="space-y-8 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Mon profil</h1>
        <p className="text-slate-300">Vos forces, axes d&apos;amélioration et badges/certificats.</p>
      </header>
      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
          <h2 className="text-lg font-semibold">Forces</h2>
          <ul className="mt-3 space-y-2 text-sm text-emerald-300">
            {strengths.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </article>
        <article className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
          <h2 className="text-lg font-semibold">Axes d&apos;amélioration</h2>
          <ul className="mt-3 space-y-2 text-sm text-amber-300">
            {improvements.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
