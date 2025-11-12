'use client';

import { Wand2, Check, Pencil } from 'lucide-react';
import { Button } from './button';
import { cn } from '../utils/cn';
import type { ReactNode } from 'react';

type EditorIAMode = 'diff' | 'live';

type EditorIAProps = {
  mode?: EditorIAMode;
  humanText: string;
  aiText: string;
  onAccept?: () => void;
};

export function EditorIA({ mode = 'diff', humanText, aiText, onAccept }: EditorIAProps) {
  return (
    <div className="flex h-full flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <Wand2 className="h-4 w-4" /> Suggestions IA
        </div>
        <Button variant="ghost" onClick={onAccept}>
          <Check className="mr-2 h-4 w-4" /> Valider
        </Button>
      </header>
      <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2">
        <Panel title="Version humaine" icon={<Pencil className="h-4 w-4" />}>
          {humanText}
        </Panel>
        <Panel title="Proposition IA" icon={<Wand2 className="h-4 w-4" />} highlight={mode === 'diff'}>
          {aiText}
        </Panel>
      </div>
      <footer className="text-xs text-slate-400">
        Les contenus restent sous validation humaine. Historique versionné & journalisé.
      </footer>
    </div>
  );
}

type PanelProps = {
  title: string;
  icon: ReactNode;
  highlight?: boolean;
  children: ReactNode;
};

function Panel({ title, icon, highlight, children }: PanelProps) {
  return (
    <article
      className={cn(
        'flex h-full flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-sm text-slate-200',
        highlight && 'border-primary/60 shadow-lg shadow-primary/20'
      )}
    >
      <header className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-400">
        {icon}
        {title}
      </header>
      <p className="whitespace-pre-wrap leading-relaxed">{children}</p>
    </article>
  );
}
