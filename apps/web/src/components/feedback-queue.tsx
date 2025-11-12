'use client';

import { useState } from 'react';
import { Button, ChatBox } from '@ia-pedago/ui';

const submissions = [
  {
    id: 'sub-1',
    learner: 'Alice Dupont',
    activity: 'Étude de cas Storytelling',
    scoreIa: 18,
    status: 'en attente'
  },
  {
    id: 'sub-2',
    learner: 'Karim Benali',
    activity: 'Quiz DataViz',
    scoreIa: 14,
    status: 'validé IA'
  }
];

export function FeedbackQueue() {
  const [messages, setMessages] = useState([
    { id: 'm1', role: 'assistant' as const, content: 'Bonjour ! Résumons les critères de la copie d\'Alice.' }
  ]);

  async function handleSend(content: string) {
    setMessages((current) => [...current, { id: `user-${Date.now()}`, role: 'user' as const, content }]);
    setMessages((current) => [
      ...current,
      {
        id: `assistant-${Date.now()}`,
        role: 'assistant' as const,
        content: 'Validation humaine requise : vérifiez le critère "Storytelling narratif".'
      }
    ]);
  }

  return (
    <div className="grid gap-6 md:grid-cols-[320px_1fr]">
      <aside className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-sm">
        <h2 className="text-lg font-semibold">File de corrections</h2>
        <ul className="space-y-3">
          {submissions.map((submission) => (
            <li key={submission.id} className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
              <p className="text-sm font-medium text-slate-200">{submission.learner}</p>
              <p className="text-xs text-slate-400">{submission.activity}</p>
              <p className="text-xs text-slate-400">Score IA: {submission.scoreIa}/20</p>
              <Button className="mt-3 w-full" variant="ghost">
                Valider
              </Button>
            </li>
          ))}
        </ul>
      </aside>
      <section className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
        <header>
          <h2 className="text-xl font-semibold">Feedback Studio</h2>
          <p className="text-xs text-slate-400">
            L&apos;IA propose un feedback détaillé, la validation humaine est obligatoire avant publication.
          </p>
        </header>
        <ChatBox messages={messages} onSend={handleSend} placeholder="Demander une justification IA" />
      </section>
    </div>
  );
}
