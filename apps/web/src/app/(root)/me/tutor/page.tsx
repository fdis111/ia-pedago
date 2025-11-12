import { ChatBox } from '@ia-pedago/ui';

const demoMessages = [
  { id: '1', role: 'assistant' as const, content: 'Salut ! Prêt·e pour un mini-quiz sur la narration visuelle ?' }
];

export default function TutorPage() {
  return (
    <div className="space-y-8 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">AI Learning Companion</h1>
        <p className="text-slate-300">
          Chat contextuel, mini-quiz adaptatifs et exercices personnalisés avec traces RGPD.
        </p>
      </header>
      <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
        <ChatBox messages={demoMessages} onSend={async () => {}} placeholder="Demande une explication ou un quiz" />
      </div>
    </div>
  );
}
