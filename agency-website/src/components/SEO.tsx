"use client";
import React from "react";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  schema?: Record<string, any>;
  faqSchema?: { question: string; answer: string }[];
  canonical?: string;
  ogImage?: string;
  twitterImage?: string;
  author?: string;
}

export default function SEO({ 
  schema, 
  faqSchema, 
  canonical,
}: SEOProps) {

  return (
    <>
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}
      {faqSchema && faqSchema.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faqSchema.map(faq => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.answer
                }
              }))
            })
          }}
        />
      )}
      {canonical && (
        <link rel="canonical" href={canonical} />
      )}
    </>
  );
}
