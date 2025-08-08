import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, FileDown, Home, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormSuccessProps {
  formData: Record<string, any>;
  onBackToHome: () => void;
  className?: string;
}

export const FormSuccess = ({ formData, onBackToHome, className }: FormSuccessProps) => {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const generateMockPDF = async () => {
    setIsGeneratingPDF(true);
    
    // Simulate PDF generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Create a mock PDF content
    const pdfContent = `
PRODUCT REPORT
=============

Product Name: ${formData.productName || 'N/A'}
Category: ${formData.category || 'N/A'}
Brand: ${formData.brand || 'N/A'}
SKU: ${formData.sku || 'N/A'}

Description:
${formData.description || 'N/A'}

Specifications:
- Weight: ${formData.weight || 'N/A'}g
- Dimensions: ${formData.dimensions || 'N/A'}
- Material: ${formData.material || 'N/A'}
- Color: ${formData.color || 'N/A'}

Pricing:
- Price: $${formData.price || 'N/A'}
- Cost Price: $${formData.costPrice || 'N/A'}
- Quantity: ${formData.quantity || 'N/A'}

Target Audience: ${formData.targetAudience || 'N/A'}

Features: ${Array.isArray(formData.features) ? formData.features.join(', ') : 'N/A'}

Compliance:
- Requires Certification: ${formData.requiresCertification || 'N/A'}
- Certifications: ${Array.isArray(formData.certifications) ? formData.certifications.join(', ') : 'N/A'}

Generated on: ${new Date().toLocaleString()}
    `;

    // Create and download the file
    const blob = new Blob([pdfContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${formData.productName || 'product'}-report.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    setIsGeneratingPDF(false);
  };

  return (
    <div className={cn("w-full max-w-2xl mx-auto", className)}>
      <Card className="shadow-xl border-0 bg-gradient-to-br from-card to-card/50 overflow-hidden">
        {/* Success Animation Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-success/5 to-primary/5" />
        
        <CardHeader className="text-center pb-6 relative">
          <div className="mx-auto w-16 h-16 bg-gradient-to-r from-success to-success/80 rounded-full flex items-center justify-center mb-4 shadow-lg">
            <CheckCircle className="w-8 h-8 text-success-foreground" />
          </div>
          
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-success to-primary bg-clip-text text-transparent">
            Success!
          </CardTitle>
          <CardDescription className="text-lg mt-2">
            Your product <span className="font-semibold text-foreground">"{formData.productName}"</span> has been registered successfully.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6 relative">
          {/* Product Summary */}
          <div className="bg-gradient-to-r from-muted/50 to-accent/30 rounded-lg p-4 border border-border/50">
            <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Product Summary
            </h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div><span className="text-muted-foreground">Category:</span> <span className="font-medium">{formData.category}</span></div>
              <div><span className="text-muted-foreground">Brand:</span> <span className="font-medium">{formData.brand}</span></div>
              <div><span className="text-muted-foreground">Price:</span> <span className="font-medium">${formData.price}</span></div>
              <div><span className="text-muted-foreground">Quantity:</span> <span className="font-medium">{formData.quantity}</span></div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <Button
              onClick={generateMockPDF}
              disabled={isGeneratingPDF}
              className="flex-1 bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg transition-all duration-300 h-12"
            >
              <FileDown className="w-5 h-5 mr-2" />
              {isGeneratingPDF ? "Generating PDF..." : "Download PDF Report"}
            </Button>

            <Button
              onClick={onBackToHome}
              variant="outline"
              className="flex-1 h-12 hover:bg-accent transition-colors duration-300"
            >
              <Home className="w-5 h-5 mr-2" />
              Back to Home
            </Button>
          </div>

          {/* Note about PDF */}
          <div className="text-center text-sm text-muted-foreground bg-muted/30 rounded-lg p-3 border border-border/50">
            <p>
              📄 <strong>Note:</strong> This is a demo version. With Supabase connected, 
              you'll get professional PDF reports with charts, images, and advanced formatting.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};