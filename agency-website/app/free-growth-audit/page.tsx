import PageComponent from "../../src/views/FreeGrowthAudit";

export const metadata = {
  title: "Free AI & Growth Audit Dubai | Automation, CRM & Funnel Review",
  description: "Request a free AI and growth audit for your Dubai business. We review workflow bottlenecks, CRM processes, automation opportunities and digital growth gaps with practical next-step recommendations.",
  alternates: {
    canonical: "https://www.asifdigital.agency/free-growth-audit"
  },
  openGraph: {
    title: "Free AI & Growth Audit Dubai | Automation, CRM & Funnel Review",
    description: "Request a free AI and growth audit for your Dubai business. We review workflow bottlenecks, CRM processes, automation opportunities and digital growth gaps with practical next-step recommendations.",
    url: "https://www.asifdigital.agency/free-growth-audit",
    images: [
      {
        url: "https://www.asifdigital.agency/images/showcase/lead-generation-website-mockup.png",
        width: 1800,
        height: 1200,
        alt: "Free AI & Growth Audit Dubai — Asif Digital"
      }
    ],
    type: "website",
    locale: "en_AE",
    siteName: "Asif Digital"
  },
  twitter: {
    card: "summary_large_image",
    title: "Free AI & Growth Audit Dubai | Automation, CRM & Funnel Review",
    description: "Request a free AI and growth audit for your Dubai business. We review workflow bottlenecks, CRM processes, automation opportunities and digital growth gaps with practical next-step recommendations.",
    images: ["https://www.asifdigital.agency/images/showcase/lead-generation-website-mockup.png"]
  }
};

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://www.asifdigital.agency/free-growth-audit#service",
        "name": "Free AI, Automation & Growth Audit Dubai",
        "serviceType": "Operational & Technology Audit",
        "provider": {
          "@type": "Organization",
          "@id": "https://www.asifdigital.agency/#organization",
          "name": "Asif Digital",
          "url": "https://www.asifdigital.agency",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.asifdigital.agency/icon-512.png"
          }
        },
        "areaServed": {
          "@type": "AdministrativeArea",
          "name": "Dubai, UAE"
        },
        "description": "Diagnostic review of workflow bottlenecks, CRM lead-flow gaps, funnel friction, and AI automation opportunities for UAE businesses.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "AED"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.asifdigital.agency"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Free Growth Audit",
            "item": "https://www.asifdigital.agency/free-growth-audit"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is this growth and automation audit free?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. There is no payment or credit card required for the initial diagnostic review, and there is no obligation to hire us afterward."
            }
          },
          {
            "@type": "Question",
            "name": "How long does it take to receive our audit deliverable?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Audits are typically completed within 2 business days. Reviews are prepared manually from your submitted context and the public customer journey we can inspect."
            }
          },
          {
            "@type": "Question",
            "name": "Do we need to grant admin passwords or CRM database access?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. We never ask for admin credentials or database access for this audit. We review public funnels, forms, speed metrics, and your submitted workflow description to diagnose bottlenecks."
            }
          },
          {
            "@type": "Question",
            "name": "How are our submitted details handled?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Submitted details are used to prepare the diagnostic review and are handled with care. We do not ask for admin passwords, database credentials, or private customer records for this audit."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageComponent />
    </>
  );
}
