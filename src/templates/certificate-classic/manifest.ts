import type { TemplateManifest } from "../types";

export const manifest: TemplateManifest = {
  id: "certificate-classic",
  name: "Certificate, Classic Style",
  category: "Certificates",
  description: "Ornate bordered certificate with a formal heading, a decorative seal, and a signature line. For completion, appreciation and participation certificates.",
  access: "free",
  accent: "#8a6d1f",
  itemColumns: [],
  sections: [
    {
      id: "issuer",
      title: "Issued by",
      fields: [
        { key: "business.name", label: "Organization / instructor name", type: "text", required: true, full: true },
        { key: "business.logo", label: "Logo (optional, shown as a small seal)", type: "image", full: true },
      ],
    },
    {
      id: "certificate",
      title: "Certificate details",
      fields: [
        { key: "extras.certTitle", label: "Certificate title", type: "text", required: true, placeholder: "Certificate of Completion", full: true },
        { key: "customer.name", label: "Recipient name", type: "text", required: true, full: true },
        { key: "extras.achievement", label: "Achievement / course title", type: "textarea", required: true, full: true, placeholder: "has successfully completed the JavaScript Programming course" },
        { key: "invoice.issueDate", label: "Date", type: "date", required: true },
        { key: "extras.location", label: "Location (optional)", type: "text", placeholder: "e.g. Lagos, Nigeria" },
        { key: "invoice.number", label: "Certificate number (optional)", type: "text", placeholder: "CERT-0001" },
      ],
    },
    {
      id: "signature",
      title: "Signature",
      fields: [
        { key: "extras.showSignature", label: "Show signature area", type: "checkbox", full: true },
        { key: "extras.signerName", label: "Name", type: "text", placeholder: "e.g. Jane Doe", showIf: { key: "extras.showSignature", equals: true } },
        { key: "extras.signerTitle", label: "Title", type: "text", placeholder: "e.g. Lead Instructor", showIf: { key: "extras.showSignature", equals: true } },
        { key: "extras.signatureImage", label: "Signature", type: "signature", full: true, showIf: { key: "extras.showSignature", equals: true } },
        { key: "extras.signatureDate", label: "Signature date", type: "date", showIf: { key: "extras.showSignature", equals: true } },
      ],
    },
  ],
};