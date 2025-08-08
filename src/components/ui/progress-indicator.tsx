import { cn } from "@/lib/utils";

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  steps: string[];
  className?: string;
}

export const ProgressIndicator = ({ 
  currentStep, 
  totalSteps, 
  steps, 
  className 
}: ProgressIndicatorProps) => {
  return (
    <div className={cn("w-full mb-8", className)}>
      {/* Progress Bar */}
      <div className="relative">
        <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-muted">
          <div 
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-primary to-primary-glow transition-all duration-500 ease-out"
          />
        </div>
        
        {/* Step Indicators */}
        <div className="flex justify-between relative -mt-6">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium border-2 transition-all duration-300",
                  index < currentStep
                    ? "bg-primary border-primary text-primary-foreground shadow-lg"
                    : index === currentStep
                    ? "bg-primary-glow border-primary-glow text-primary-foreground shadow-lg animate-pulse"
                    : "bg-background border-border text-muted-foreground"
                )}
              >
                {index < currentStep ? (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  index + 1
                )}
              </div>
              <span className={cn(
                "mt-2 text-xs font-medium transition-colors duration-300",
                index <= currentStep ? "text-primary" : "text-muted-foreground"
              )}>
                {step}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};