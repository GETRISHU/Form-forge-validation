Form Forge Validation
A modern, AI-assisted product report generation and validation system built with Vite, TypeScript, React, shadcn-ui, and Tailwind CSS.

This project allows users to enter product details, validates input in real-time, and generates a PDF report containing all structured product data.

🚀 Tech Stack
Vite – Lightning-fast dev environment

TypeScript – Static type safety for maintainable code

React – Component-based UI

shadcn-ui – Accessible UI components

Tailwind CSS – Utility-first CSS framework

pdfmake / jsPDF – PDF generation

📦 Setup Instructions

# Clone the repository
git clone https://github.com/GETRISHU/Form-forge-validation.git

# Navigate into the project folder
cd Form-forge-validation

# Install dependencies
npm install

# Start development server
npm run dev

# Build production files
npm run build
✨ Features
Form Validation – Ensures required fields and formats are correct

Dynamic PDF Generation – Create downloadable product reports from form data

Responsive Design (Tablet & Desktop) – Mobile optimization planned for future release

Reusable Components – Clean, modular architecture

Customizable Fields – Easily extendable for new product attributes

🤖 AI Service Documentation
This project includes an AI-assisted development process in which prompts were used to:

Draft component structures and validation logic

Suggest field labels and report formatting styles

Refactor code for better maintainability

Write initial README documentation

AI is not used at runtime; all processing happens locally in the browser, ensuring full transparency and no external data sharing.

📝 Sample Product Entry
Example Input:


Product Name: Eco Water Bottle  
Category: Kitchenware  
Brand: AquaPure  
SKU: EB1234  
Description: BPA-free reusable water bottle  
Weight: 350g  
Dimensions: 25cm x 7cm  
Material: Stainless Steel  
Color: Blue  
Price: $19.99  
Cost Price: $10.00  
Quantity: 500  
Target Audience: Outdoor Enthusiasts  
Features: Leak-proof, Thermal Insulation  
Requires Certification: Yes  
Certifications: FDA Approved, ISO 9001
Generated PDF Report Output:


PRODUCT REPORT
==============

Product Name: Eco Water Bottle
Category: Kitchenware
Brand: AquaPure
SKU: EB1234

Description:
BPA-free reusable water bottle

Specifications:
- Weight: 350g
- Dimensions: 25cm x 7cm
- Material: Stainless Steel
- Color: Blue

Pricing:
- Price: $19.99
- Cost Price: $10.00
- Quantity: 500

Target Audience: Outdoor Enthusiasts

Features: Leak-proof, Thermal Insulation

Compliance:
- Requires Certification: Yes
- Certifications: FDA Approved, ISO 9001

Generated on: 08/08/2025, 14:32:45
💭 Reflection
During development, I used AI tools primarily as a coding assistant — to quickly scaffold components, generate validation logic, and create structured documentation. This helped speed up repetitive coding tasks, allowing me to focus on refining the UI/UX and ensuring the generated reports met professional standards.

In terms of architecture and design, I followed a modular component approach so each part of the system (form fields, validators, PDF generation) can be reused or replaced independently. The product transparency logic ensures that all report fields are clearly labeled, and empty fields are explicitly marked as “N/A,” preventing ambiguity in generated documents.

This approach aligns with good software engineering practices — clarity, maintainability, and user trust — which are especially important when dealing with structured business data.
