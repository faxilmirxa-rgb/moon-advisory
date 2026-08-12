import { LegalPageLayout } from "../components/legal/LegalPageLayout";

const SECTIONS = [
  {
    id: "information-we-collect",
    heading: "Information We Collect",
    blocks: [
      {
        type: "paragraph",
        text: "We may collect personal information that you provide to us, including but not limited to:",
      },
      {
        type: "list",
        items: [
          "Name, email address, phone number, and company details when you fill out our \u201cStart the Conversation\u201d or contact forms.",
          "Usage data automatically collected when you visit our website (e.g., IP address, browser type, pages visited) via cookies and analytics tools to optimize user experience.",
        ],
      },
    ],
  },
  {
    id: "how-we-use-information",
    heading: "How We Use Your Information",
    blocks: [
      {
        type: "paragraph",
        text: "We use the information we collect to:",
      },
      {
        type: "list",
        items: [
          "Provide, operate, and maintain our website.",
          "Respond to your inquiries and schedule discovery calls or consultations.",
          "Send you professional thought leadership materials, reports, or industry observations (only if you have opted in).",
        ],
      },
    ],
  },
  {
    id: "data-security",
    heading: "Data Security and Confidentiality",
    blocks: [
      {
        type: "paragraph",
        text: "As a consulting firm dealing with pre-launch real estate data, we take confidentiality seriously. Information collected via this website is stored securely.",
      },
      {
        type: "paragraph",
        text: "We do not sell, trade, or rent your personal identification information to third parties.",
      },
    ],
  },
  {
    id: "contact-us",
    heading: "Contact Us",
    blocks: [
      {
        type: "paragraph",
        text: "If you have any questions about this Privacy Policy, please contact us:",
      },
      {
        type: "list",
        items: [
          "Email: info@moonadvisory.in",
          "Address: 43EQ, Smartworks, Survey No 43 H. No. 8/1 P, Plot A, Balewadi, Pune, Maharashtra 411045",
        ],
      },
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Privacy Policy"
      effectiveDate="Effective Date: August 3, 2026"
      intro='Formalis Moon Initiative Private Limited ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and disclosed by Moon Advisory.'
      sections={SECTIONS}
    />
  );
}