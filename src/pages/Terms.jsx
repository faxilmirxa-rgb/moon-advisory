import { LegalPageLayout } from "../components/legal/LegalPageLayout";

const SECTIONS = [
  {
    id: "intellectual-property",
    heading: "Intellectual Property Rights",
    blocks: [
      {
        type: "paragraph",
        text: "Unless otherwise stated, Formalis Moon Initiative Private Limited and/or its licensors own the intellectual property rights for all material on this website. All intellectual property rights are reserved.",
      },
      {
        type: "paragraph",
        text: "You may view and/or print pages from https://moonadvisory.in for your own personal use, subject to the restrictions set out below.",
      },
      {
        type: "paragraph",
        text: "You must not:",
      },
      {
        type: "list",
        items: [
          "Republish material from this website.",
          "Sell, rent, or sub-license material from this website.",
          "Reproduce, duplicate, or copy proprietary frameworks (e.g., The Moon Engine, Value Leak Audit frameworks) without explicit written consent.",
        ],
      },
    ],
  },
  {
    id: "advisory-disclaimer",
    heading: "Professional Advisory Disclaimer",
    blocks: [
      {
        type: "paragraph",
        text: "The content provided on this website, including blog posts, case studies, and framework descriptions, is for informational purposes only. It does not constitute binding financial, architectural, or legal advice.",
      },
      {
        type: "paragraph",
        text: "Client engagements and ROI projections are subject to the specific terms outlined in individual service contracts and NDAs.",
      },
    ],
  },
  {
    id: "governing-law",
    heading: "Governing Law",
    blocks: [
      {
        type: "paragraph",
        text: "These terms and conditions are governed by and construed in accordance with the laws of India. Any disputes relating to these terms and conditions will be subject to the exclusive jurisdiction of the courts of Pune, Maharashtra, India.",
      },
    ],
  },
];

export default function Terms() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Terms & Conditions"
      effectiveDate="Effective Date: August 3, 2026"
      intro="These Terms & Conditions govern your use of the website located at moonadvisory.in. By accessing this website, you accept these terms in full — please do not continue to use the site if you do not accept all of the terms and conditions stated on this page."
      sections={SECTIONS}
    />
  );
}