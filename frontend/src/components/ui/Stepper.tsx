import { Check } from 'lucide-react';

type StepperProps = {
  steps: string[];
  activeIndex: number;
};

export function Stepper({ steps, activeIndex }: StepperProps) {
  return (
    <ol className="stepper" aria-label="Workflow steps">
      {steps.map((step, index) => {
        const state = index < activeIndex ? 'done' : index === activeIndex ? 'current done' : '';
        return (
          <li key={step} className={`step ${state}`} aria-current={index === activeIndex ? 'step' : undefined}>
            <span>{index < activeIndex ? <Check size={16} strokeWidth={3} /> : index + 1}</span>
            <p>{step}</p>
          </li>
        );
      })}
    </ol>
  );
}
