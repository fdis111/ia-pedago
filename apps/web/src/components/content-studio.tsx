'use client';

import { useState } from 'react';
import { Button, EditorIA, FileDrop, Stepper } from '@ia-pedago/ui';
import { useForm } from 'react-hook-form';

const steps = ['Objectifs', 'Contenus', 'Validation', 'Export'];

type FormValues = {
  objectifs: string;
  public: string;
  duree: string;
  competences: string;
};

export function ContentStudio() {
  const [step, setStep] = useState(0);
  const { register, watch } = useForm<FormValues>({
    defaultValues: {
      objectifs: 'Comprendre les fondamentaux du data storytelling',
      public: 'Managers non techniques',
      duree: '90',
      competences: 'Analyser un jeu de données, raconter avec impact'
    }
  });

  return (
    <div className="space-y-8 rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">IA Content Studio</h1>
        <p className="text-slate-300">
          Wizard collaboratif pour co-concevoir un parcours aligné sur vos compétences clés.
        </p>
      </header>
      <Stepper currentStep={step} steps={steps} />
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <label className="block text-sm">
            Objectifs pédagogiques
            <textarea
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
              rows={4}
              {...register('objectifs')}
            />
          </label>
          <label className="block text-sm">
            Public cible
            <input
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
              {...register('public')}
            />
          </label>
          <div className="grid grid-cols-2 gap-4">
            <label className="block text-sm">
              Durée (min)
              <input
                className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
                type="number"
                {...register('duree')}
              />
            </label>
            <label className="block text-sm">
              Compétences clés
              <input
                className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
                {...register('competences')}
              />
            </label>
          </div>
          <FileDrop label="Importer des ressources (PDF, DOCX)" onFiles={(files) => console.info(files)} />
        </div>
        <EditorIA
          mode="diff"
          humanText="Structurer une introduction engageante avec un cas réel."
          aiText={`Objectifs actuels: ${watch('objectifs')}`}
          onAccept={() => setStep((current) => Math.min(current + 1, steps.length - 1))}
        />
      </div>
      <footer className="flex justify-between">
        <Button variant="ghost" onClick={() => setStep((current) => Math.max(current - 1, 0))}>
          Retour
        </Button>
        <Button onClick={() => setStep((current) => Math.min(current + 1, steps.length - 1))}>Continuer</Button>
      </footer>
    </div>
  );
}
