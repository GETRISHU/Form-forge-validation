import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressIndicator } from "@/components/ui/progress-indicator";
import { FormField, FormFieldConfig } from "./FormField";
import { FormSuccess } from "./FormSuccess";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export interface FormStep {
  id: string;
  title: string;
  description?: string;
  fields: FormFieldConfig[];
}

interface MultiStepFormProps {
  steps: FormStep[];
  onSubmit: (data: Record<string, any>) => void;
  className?: string;
}

export const MultiStepForm = ({ steps, onSubmit, className }: MultiStepFormProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const { toast } = useToast();

  // Filter fields based on conditional logic
  const visibleFields = useMemo(() => {
    return steps[currentStep]?.fields.filter(field => {
      if (!field.conditionalOn) return true;
      
      const dependentValue = formData[field.conditionalOn.fieldId];
      const expectedValue = field.conditionalOn.value;
      
      if (Array.isArray(expectedValue)) {
        return expectedValue.includes(dependentValue);
      }
      
      return dependentValue === expectedValue;
    }) || [];
  }, [currentStep, steps, formData]);

  const validateField = (field: FormFieldConfig, value: any): string | null => {
    if (field.required && (!value || (Array.isArray(value) && value.length === 0))) {
      return `${field.label} is required`;
    }

    if (field.validation) {
      const { min, max, pattern } = field.validation;
      
      if (min !== undefined && value && value.length < min) {
        return `${field.label} must be at least ${min} characters`;
      }
      
      if (max !== undefined && value && value.length > max) {
        return `${field.label} must be no more than ${max} characters`;
      }
      
      if (pattern && value && !new RegExp(pattern).test(value)) {
        return `${field.label} format is invalid`;
      }
    }

    return null;
  };

  const validateCurrentStep = (): boolean => {
    const stepErrors: Record<string, string> = {};
    
    visibleFields.forEach(field => {
      const error = validateField(field, formData[field.id]);
      if (error) {
        stepErrors[field.id] = error;
      }
    });

    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const handleFieldChange = (fieldId: string, value: any) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }));
    
    // Clear error for this field
    if (errors[fieldId]) {
      setErrors(prev => ({ ...prev, [fieldId]: '' }));
    }
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      if (currentStep < steps.length - 1) {
        setCurrentStep(prev => prev + 1);
      } else {
        handleSubmit();
      }
    } else {
      toast({
        title: "Validation Error",
        description: "Please fix the errors before proceeding.",
        variant: "destructive",
      });
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(0, prev - 1));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      setIsCompleted(true);
      toast({
        title: "Success!",
        description: "Form submitted successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit form. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackToHome = () => {
    setIsCompleted(false);
    setCurrentStep(0);
    setFormData({});
    setErrors({});
  };

  const isLastStep = currentStep === steps.length - 1;
  const stepTitles = steps.map(step => step.title);
  const currentStepData = steps[currentStep];

  // Show success screen after completion
  if (isCompleted) {
    return <FormSuccess formData={formData} onBackToHome={handleBackToHome} className={className} />;
  }

  return (
    <div className={cn("w-full max-w-2xl mx-auto", className)}>
      <ProgressIndicator
        currentStep={currentStep}
        totalSteps={steps.length}
        steps={stepTitles}
      />

      <Card className="shadow-lg border-0 bg-gradient-to-br from-card to-card/50">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
            {currentStepData?.title}
          </CardTitle>
          {currentStepData?.description && (
            <CardDescription className="text-base mt-2">
              {currentStepData.description}
            </CardDescription>
          )}
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="grid gap-6">
            {visibleFields.map((field) => (
              <FormField
                key={field.id}
                config={field}
                value={formData[field.id]}
                onChange={(value) => handleFieldChange(field.id, value)}
                error={errors[field.id]}
              />
            ))}
          </div>

          <div className="flex justify-between pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="flex items-center gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>

            <Button
              type="button"
              onClick={handleNext}
              disabled={isSubmitting}
              className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg transition-all duration-300"
            >
              {isLastStep ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  {isSubmitting ? "Submitting..." : "Submit"}
                </>
              ) : (
                <>
                  Next
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};