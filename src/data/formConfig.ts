import { FormStep } from "@/components/forms/MultiStepForm";

export const productFormSteps: FormStep[] = [
  {
    id: "basic-info",
    title: "Basic Information",
    description: "Let's start with the essential details about your product",
    fields: [
      {
        id: "productName",
        type: "text",
        label: "Product Name",
        placeholder: "Enter your product name",
        required: true,
        validation: { min: 2, max: 100 }
      },
      {
        id: "category",
        type: "select",
        label: "Product Category",
        placeholder: "Select a category",
        required: true,
        options: [
          { value: "electronics", label: "Electronics" },
          { value: "clothing", label: "Clothing & Accessories" },
          { value: "home", label: "Home & Garden" },
          { value: "health", label: "Health & Beauty" },
          { value: "sports", label: "Sports & Outdoors" },
          { value: "automotive", label: "Automotive" },
          { value: "other", label: "Other" }
        ]
      },
      {
        id: "brand",
        type: "text",
        label: "Brand",
        placeholder: "Enter brand name",
        required: true
      },
      {
        id: "sku",
        type: "text",
        label: "SKU (Stock Keeping Unit)",
        placeholder: "Enter SKU",
        required: false
      }
    ]
  },
  {
    id: "product-details",
    title: "Product Details",
    description: "Provide detailed information about your product",
    fields: [
      {
        id: "description",
        type: "textarea",
        label: "Product Description",
        placeholder: "Describe your product in detail",
        required: true,
        validation: { min: 10, max: 1000 }
      },
      {
        id: "features",
        type: "checkbox",
        label: "Key Features",
        required: false,
        options: [
          { value: "waterproof", label: "Waterproof" },
          { value: "wireless", label: "Wireless" },
          { value: "rechargeable", label: "Rechargeable" },
          { value: "portable", label: "Portable" },
          { value: "eco-friendly", label: "Eco-friendly" },
          { value: "handmade", label: "Handmade" }
        ]
      },
      {
        id: "targetAudience",
        type: "radio",
        label: "Primary Target Audience",
        required: true,
        options: [
          { value: "adults", label: "Adults (18+)" },
          { value: "teens", label: "Teenagers (13-17)" },
          { value: "kids", label: "Children (0-12)" },
          { value: "seniors", label: "Seniors (65+)" },
          { value: "professionals", label: "Professionals" }
        ]
      }
    ]
  },
  {
    id: "specifications",
    title: "Specifications",
    description: "Technical and physical specifications",
    fields: [
      {
        id: "weight",
        type: "number",
        label: "Weight (in grams)",
        placeholder: "Enter weight",
        required: false
      },
      {
        id: "dimensions",
        type: "text",
        label: "Dimensions (L x W x H)",
        placeholder: "e.g., 10cm x 5cm x 2cm",
        required: false
      },
      {
        id: "material",
        type: "select",
        label: "Primary Material",
        placeholder: "Select primary material",
        required: true,
        options: [
          { value: "plastic", label: "Plastic" },
          { value: "metal", label: "Metal" },
          { value: "wood", label: "Wood" },
          { value: "fabric", label: "Fabric" },
          { value: "glass", label: "Glass" },
          { value: "ceramic", label: "Ceramic" },
          { value: "leather", label: "Leather" },
          { value: "rubber", label: "Rubber" },
          { value: "composite", label: "Composite" }
        ]
      },
      {
        id: "color",
        type: "select",
        label: "Available Colors",
        placeholder: "Select available colors",
        required: true,
        options: [
          { value: "black", label: "Black" },
          { value: "white", label: "White" },
          { value: "red", label: "Red" },
          { value: "blue", label: "Blue" },
          { value: "green", label: "Green" },
          { value: "yellow", label: "Yellow" },
          { value: "multicolor", label: "Multiple Colors" }
        ]
      }
    ]
  },
  {
    id: "pricing-inventory",
    title: "Pricing & Inventory",
    description: "Set your pricing and inventory details",
    fields: [
      {
        id: "price",
        type: "number",
        label: "Price (USD)",
        placeholder: "Enter price",
        required: true,
        validation: { min: 0 }
      },
      {
        id: "costPrice",
        type: "number",
        label: "Cost Price (USD)",
        placeholder: "Enter cost price",
        required: false,
        validation: { min: 0 }
      },
      {
        id: "quantity",
        type: "number",
        label: "Available Quantity",
        placeholder: "Enter quantity in stock",
        required: true,
        validation: { min: 0 }
      },
      {
        id: "minOrderQuantity",
        type: "number",
        label: "Minimum Order Quantity",
        placeholder: "Enter minimum order quantity",
        required: false,
        validation: { min: 1 }
      }
    ]
  },
  {
    id: "compliance",
    title: "Compliance & Certifications",
    description: "Compliance information and certifications",
    fields: [
      {
        id: "requiresCertification",
        type: "radio",
        label: "Does this product require special certifications?",
        required: true,
        options: [
          { value: "yes", label: "Yes" },
          { value: "no", label: "No" }
        ]
      },
      {
        id: "certifications",
        type: "checkbox",
        label: "Available Certifications",
        required: false,
        conditionalOn: {
          fieldId: "requiresCertification",
          value: "yes"
        },
        options: [
          { value: "ce", label: "CE Marking" },
          { value: "fcc", label: "FCC Certification" },
          { value: "rohs", label: "RoHS Compliance" },
          { value: "iso", label: "ISO Certification" },
          { value: "fda", label: "FDA Approved" },
          { value: "organic", label: "Organic Certification" }
        ]
      },
      {
        id: "safetyWarnings",
        type: "textarea",
        label: "Safety Warnings",
        placeholder: "Enter any safety warnings or precautions",
        required: false,
        validation: { max: 500 }
      }
    ]
  }
];