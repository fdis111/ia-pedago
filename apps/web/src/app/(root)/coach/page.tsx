import { ChatBox } from '@ia-pedago/ui';

const messages = [
  {
    id: '1',
    role: 'assistant' as const,
    content: 'Bonjour, quels sont vos objectifs pédagogiques cette semaine ?'
  }
];

export default function CoachPage() {
  return (
    <div className="space-y-8 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">AI Pedago Coach</h1>
        <p className="text-slate-300">
          Copilote éthique pour planifier vos séquences, aligner les évaluations et suivre la charte IA.
        </p>
      </header>
      <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
        <ChatBox messages={messages} onSend={async () => {}} placeholder="Demandez un conseil, une ressource..." />
      </div>
    </div>
  );
}
