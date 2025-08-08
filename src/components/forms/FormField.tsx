import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export interface FormFieldConfig {
  id: string;
  type: 'text' | 'email' | 'number' | 'textarea' | 'select' | 'checkbox' | 'radio';
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
  };
  conditionalOn?: {
    fieldId: string;
    value: string | string[];
  };
}

interface FormFieldProps {
  config: FormFieldConfig;
  value: any;
  onChange: (value: any) => void;
  error?: string;
  className?: string;
}

export const FormField = ({ config, value, onChange, error, className }: FormFieldProps) => {
  const renderField = () => {
    switch (config.type) {
      case 'text':
      case 'email':
      case 'number':
        return (
          <Input
            type={config.type}
            id={config.id}
            placeholder={config.placeholder}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={cn(error && "border-destructive focus-visible:ring-destructive")}
          />
        );

      case 'textarea':
        return (
          <Textarea
            id={config.id}
            placeholder={config.placeholder}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={cn("min-h-[100px]", error && "border-destructive focus-visible:ring-destructive")}
          />
        );

      case 'select':
        return (
          <Select value={value || ''} onValueChange={onChange}>
            <SelectTrigger className={cn(error && "border-destructive focus-visible:ring-destructive")}>
              <SelectValue placeholder={config.placeholder} />
            </SelectTrigger>
            <SelectContent>
              {config.options?.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case 'checkbox':
        return (
          <div className="space-y-2">
            {config.options?.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`${config.id}-${option.value}`}
                  checked={Array.isArray(value) ? value.includes(option.value) : false}
                  onCheckedChange={(checked) => {
                    const currentValues = Array.isArray(value) ? value : [];
                    if (checked) {
                      onChange([...currentValues, option.value]);
                    } else {
                      onChange(currentValues.filter((v: string) => v !== option.value));
                    }
                  }}
                />
                <Label 
                  htmlFor={`${config.id}-${option.value}`}
                  className="text-sm font-normal"
                >
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
        );

      case 'radio':
        return (
          <RadioGroup value={value || ''} onValueChange={onChange}>
            {config.options?.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <RadioGroupItem value={option.value} id={`${config.id}-${option.value}`} />
                <Label 
                  htmlFor={`${config.id}-${option.value}`}
                  className="text-sm font-normal"
                >
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        );

      default:
        return null;
    }
  };

  return (
    <div className={cn("space-y-2", className)}>
      <Label 
        htmlFor={config.id} 
        className={cn(
          "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
          config.required && "after:content-['*'] after:ml-1 after:text-destructive"
        )}
      >
        {config.label}
      </Label>
      {renderField()}
      {error && (
        <p className="text-sm text-destructive font-medium">{error}</p>
      )}
    </div>
  );
};