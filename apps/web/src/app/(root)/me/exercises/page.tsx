const exercises = [
  {
    id: 'ex1',
    title: 'Quiz narration visuelle',
    status: 'En cours',
    feedback: 'L\'IA propose de renforcer la cohérence visuelle.'
  },
  {
    id: 'ex2',
    title: 'Projet storytelling',
    status: 'À valider',
    feedback: 'Validation humaine nécessaire.'
  }
];

export default function ExercisesPage() {
  return (
    <div className="space-y-8 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Mes exercices</h1>
        <p className="text-slate-300">Feedback instantané, réessais assistés par l&apos;IA.</p>
      </header>
      <div className="space-y-4">
        {exercises.map((exercise) => (
          <article key={exercise.id} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
            <h2 className="text-lg font-semibold">{exercise.title}</h2>
            <p className="text-sm text-slate-300">Statut : {exercise.status}</p>
            <p className="mt-2 text-xs text-slate-400">{exercise.feedback}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
