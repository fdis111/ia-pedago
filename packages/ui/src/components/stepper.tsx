import { cn } from '../utils/cn';

type StepperProps = {
  steps: string[];
  currentStep: number;
};

export function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <ol className="flex flex-wrap gap-4">
      {steps.map((step, index) => {
        const isActive = index <= currentStep;
        return (
          <li
            key={step}
            className={cn(
              'flex items-center gap-3 rounded-full border px-4 py-2 text-sm transition',
              isActive
                ? 'border-primary/60 bg-primary/20 text-primary-foreground'
                : 'border-slate-800 bg-slate-900 text-slate-400'
            )}
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-current text-xs">
              {index + 1}
            </span>
            {step}
          </li>
        );
      })}
    </ol>
  );
}
