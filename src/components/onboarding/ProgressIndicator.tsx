interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export const ProgressIndicator = ({ currentStep, totalSteps }: ProgressIndicatorProps) => (
  <div
    className="mb-6"
    role="progressbar"
    aria-valuemin={1}
    aria-valuemax={totalSteps}
    aria-valuenow={currentStep + 1}
  >
    <p className="mb-2 text-sm font-medium text-muted-foreground">
      {currentStep + 1} / {totalSteps}
    </p>
    <div className="flex gap-1.5">
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div
          key={index}
          className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
            index <= currentStep ? 'bg-primary' : 'bg-border'
          }`}
        />
      ))}
    </div>
  </div>
);
