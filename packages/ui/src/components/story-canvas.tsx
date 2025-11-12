'use client';

import { useState } from 'react';
import { Button } from './button';

export type StoryBlock = {
  id: string;
  type: 'theorie' | 'activite' | 'evaluation';
  titre: string;
  duree: number;
};

const palette: StoryBlock[] = [
  { id: 'pal-1', type: 'theorie', titre: 'Concept clé', duree: 10 },
  { id: 'pal-2', type: 'activite', titre: 'Atelier pair à pair', duree: 20 },
  { id: 'pal-3', type: 'evaluation', titre: 'Quiz formatif', duree: 8 }
];

export function StoryCanvas() {
  const [blocks, setBlocks] = useState<StoryBlock[]>([
    { id: 'block-1', type: 'theorie', titre: 'Introduction', duree: 5 },
    { id: 'block-2', type: 'activite', titre: 'Étude de cas', duree: 15 }
  ]);

  return (
    <div className="grid gap-6 md:grid-cols-[220px_1fr]">
      <aside className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-sm">
        <h3 className="font-semibold text-slate-200">Palette</h3>
        <p className="text-xs text-slate-400">Glissez-déposez ou cliquez pour ajouter au storyboard.</p>
        <div className="space-y-3">
          {palette.map((item) => (
            <button
              key={item.id}
              className="flex w-full flex-col rounded-lg border border-slate-700 bg-slate-900/80 p-3 text-left text-xs text-slate-200"
              onClick={() => setBlocks((current) => [...current, { ...item, id: `${item.id}-${Date.now()}` }])}
            >
              <span className="text-sm font-medium capitalize">{item.type}</span>
              <span>{item.titre}</span>
              <span className="text-[10px] text-slate-400">{item.duree} min</span>
            </button>
          ))}
        </div>
      </aside>
      <section className="space-y-4 rounded-2xl border border-dashed border-slate-800 bg-slate-950/50 p-6">
        <header className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Storyboard</h2>
            <p className="text-xs text-slate-400">Validation humaine obligatoire avant export SCORM.</p>
          </div>
          <Button>Exporter SCORM</Button>
        </header>
        <ol className="space-y-3">
          {blocks.map((block, index) => (
            <li key={block.id} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <div>
                <span className="text-xs uppercase text-slate-400">Étape {index + 1}</span>
                <h3 className="text-lg font-medium">{block.titre}</h3>
                <p className="text-xs text-slate-400">Type: {block.type}</p>
              </div>
              <span className="text-sm text-slate-300">{block.duree} min</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
