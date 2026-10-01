export const serviceDetails = [
  {
    slug: "income-tax",
    title: "Income Tax Services",
    description: "Practical support for income tax returns, tax records, notices, and related individual or business requirements.",
    categories: [
      { title: "ITR Filing", services: ["Individual ITR Filing", "Salary ITR Filing", "Business ITR Filing", "Professional ITR Filing", "HUF ITR Filing", "Other ITR Filing"] },
      { title: "Tax Documentation", services: ["Income Tax Document Verification", "ITR Document Checking", "Tax Document Preparation", "Filing Documentation Assistance"] },
      { title: "Capital Gain & Property Tax", services: ["Capital Gain Tax", "Property Sale Related ITR", "Property Income", "Rental Income Related Tax", "Capital Gain Calculation"] },
      { title: "Income Tax Notice", services: ["Income Tax Notice Assistance", "Notice Reply Assistance", "Tax Compliance Support"] },
      { title: "Other Income Tax Services", services: ["Income Tax Return Revision", "Tax Calculation", "Tax Filing Assistance", "Income Tax Consultancy"] },
    ],
  },
  {
    slug: "gst",
    title: "GST Services",
    description: "GST registration, return filing, compliance, advisory, and notice support for businesses and professionals.",
    categories: [
      { title: "GST Registration", services: ["New GST Registration", "Voluntary GST Registration", "Composition Scheme Registration", "GST Amendment", "GST Cancellation", "GST Revocation"] },
      { title: "GST Return Filing", services: ["GSTR-1 Filing", "GSTR-3B Filing", "GSTR-9 Filing", "GSTR-9C", "Nil GST Return", "Late Return Filing", "Monthly GST Return", "Quarterly GST Return"] },
      { title: "GST Compliance", services: ["GST Reconciliation", "ITC Reconciliation", "GST Notice Reply", "GST Audit Assistance", "GST Assessment Support", "GST Refund Processing", "LUT Application", "E-Invoicing Compliance", "E-Way Bill Generation"] },
      { title: "GST Consultancy", services: ["GST Planning & Advisory", "GST Health Check", "GST Compliance Review", "GST Impact Analysis", "GST Training", "Business GST Consultation"] },
      { title: "GST Notice & Litigation", services: ["Department Notice Reply", "Show Cause Notice Reply", "GST Appeal Filing", "GST Hearing Representation", "GST Refund Dispute Assistance"] },
      { title: "GST for Businesses", services: ["GST for Proprietorship", "GST for Partnership Firms", "GST for LLP", "GST for Private Limited Companies", "GST for Trusts & NGOs", "GST for E-Commerce Sellers", "GST for Freelancers & Professionals"] },
      { title: "GST Registration Modification", services: ["Address Change", "Mobile Number Update", "Email Update", "Bank Account Update", "Partner/Director Addition or Removal", "Business Activity Change", "Trade Name Change"] },
      { title: "Special GST Services", services: ["GST Refund", "Export GST Assistance", "Import GST Guidance", "RCM Compliance", "TDS/TCS under GST", "GST Registration for E-Commerce Sellers", "GST Compliance for Startups"] },
    ],
  },
  {
    slug: "tax-planning",
    title: "Tax Planning & Advisory",
    description: "Personalized guidance to plan tax obligations, understand available benefits, and make informed financial decisions.",
    categories: [
      { title: "Tax Planning", services: ["Individual Tax Planning", "Business Tax Planning", "Annual Tax Planning", "Tax Saving Planning"] },
      { title: "Tax Saving", services: ["Tax Saving Advisory", "Deduction Planning", "Investment-based Tax Planning", "Tax Benefit Guidance"] },
      { title: "Tax Advisory", services: ["Income Tax Advisory", "GST Advisory", "Business Tax Advisory", "Tax Structure Advisory"] },
      { title: "Financial & Tax Consultation", services: ["Tax Calculation", "Tax Liability Planning", "Tax Compliance Advisory", "Tax Optimization Guidance"] },
    ],
  },
  {
    slug: "business-registration",
    title: "Business Registration",
    description: "Assistance with business setup, MSME registration, documentation, and essential business record updates.",
    categories: [
      { title: "Business Registration", services: ["Proprietorship Registration", "Partnership Firm Registration", "LLP Registration", "Private Limited Company Registration", "Startup Registration"] },
      { title: "MSME / Udyam", services: ["Udyam Registration", "MSME Registration", "MSME Certificate Assistance", "MSME Update / Modification"] },
      { title: "Business Documentation", services: ["Business PAN/TAN Assistance", "Business Documentation", "Registration Documentation", "Business Information Update"] },
      { title: "Business Changes", services: ["Business Address Change", "Partner/Director Changes", "Business Activity Change", "Business Name/Trade Name Change"] },
    ],
  },
  {
    slug: "compliance",
    title: "Compliance & Returns",
    description: "Ongoing support for tax returns, GST requirements, and recurring business compliance documentation.",
    categories: [
      { title: "Income Tax Compliance", services: ["Income Tax Return Filing", "Revised Return", "Tax Compliance", "Tax Documentation"] },
      { title: "GST Compliance", services: ["GST Return Filing", "GST Reconciliation", "GST Compliance", "E-Invoicing", "E-Way Bill"] },
      { title: "Business Compliance", services: ["Regular Business Compliance", "Statutory Compliance Assistance", "Business Documentation", "Compliance Review"] },
      { title: "Return Filing", services: ["Monthly Returns", "Quarterly Returns", "Annual Returns", "Nil Returns", "Revised Returns"] },
    ],
  },
  {
    slug: "revenue",
    title: "Revenue Services",
    description: "Assistance with revenue, land, and property records, applications, and related government documentation.",
    categories: [
      { title: "Revenue Related Services", services: ["Revenue Document Assistance", "Land Record Related Assistance", "Property Document Assistance", "Revenue Application Assistance"] },
      { title: "Property Related", services: ["Property Documentation", "Property Record Assistance", "Ownership Document Assistance", "Property-related Application Assistance"] },
      { title: "Government Documentation", services: ["Government Application Assistance", "Revenue Office Documentation", "Document Verification Assistance", "Application Preparation"] },
    ],
  },
];

export const getServiceDetails = (slug) => serviceDetails.find((service) => service.slug === slug);
