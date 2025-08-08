import { MultiStepForm } from "@/components/forms/MultiStepForm";
import { productFormSteps } from "@/data/formConfig";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, CheckCircle, Database, Shield } from "lucide-react";

const Index = () => {
  const { toast } = useToast();

  const handleFormSubmit = async (data: Record<string, any>) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log("Form Data:", data);
    
    toast({
      title: "Product Registered Successfully!",
      description: "Your product information has been saved and is ready for reporting.",
    });
  };

  const features = [
    {
      icon: FileText,
      title: "Dynamic Forms",
      description: "Multi-step forms with conditional logic that adapts based on your responses"
    },
    {
      icon: Database,
      title: "Secure Storage",
      description: "All product data is securely stored and easily accessible for future reference"
    },
    {
      icon: CheckCircle,
      title: "Smart Validation",
      description: "Built-in validation ensures data quality and completeness"
    },
    {
      icon: Shield,
      title: "Compliance Ready",
      description: "Includes compliance tracking and certification management"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <div className="container mx-auto px-4 pt-8 pb-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent mb-4">
            Form Report Forge
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Create dynamic product forms, collect data securely, and generate comprehensive reports with ease.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-card to-card/50">
              <CardHeader className="pb-3">
                <feature.icon className="w-8 h-8 mx-auto text-primary mb-2" />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Form */}
        <MultiStepForm 
          steps={productFormSteps}
          onSubmit={handleFormSubmit}
        />
      </div>
    </div>
  );
};

export default Index;
