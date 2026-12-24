import React from "react";
import type { Metadata } from "next";
import ClinicLeadGenUae from "../../../src/views/ClinicLeadGenUae";

export const metadata: Metadata = {
  title: "Dental & Aesthetic Clinic Lead Generation UAE | WhatsApp AI",
  description:
    "AI lead generation and WhatsApp booking automation for dental and aesthetic clinics in Dubai, Sharjah & Abu Dhabi. Bilingual intake, 0% commission.",
  alternates: {
    canonical: "https://www.asifdigital.agency/services/clinic-lead-generation-uae",
  },
  openGraph: {
    title: "Dental & Aesthetic Clinic Lead Generation UAE | WhatsApp AI",
    description:
      "AI lead generation and WhatsApp booking automation for dental and aesthetic clinics in Dubai, Sharjah & Abu Dhabi. Bilingual intake, 0% commission.",
    url: "https://www.asifdigital.agency/services/clinic-lead-generation-uae",
    siteName: "Asif Digital",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dental & Aesthetic Clinic Lead Generation UAE | WhatsApp AI",
    description:
      "AI lead generation and WhatsApp booking automation for dental and aesthetic clinics in Dubai, Sharjah & Abu Dhabi. Bilingual intake, 0% commission.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.asifdigital.agency/services/clinic-lead-generation-uae#service",
      name: "Dental & Aesthetic Clinic Lead Generation UAE",
      serviceType: "Clinic Lead Generation & WhatsApp Booking Automation",
      provider: {
        "@type": "Organization",
        "@id": "https://www.asifdigital.agency/#organization",
        name: "Asif Digital Agency",
        url: "https://www.asifdigital.agency",
      },
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "City", name: "Sharjah" },
        { "@type": "City", name: "Abu Dhabi" },
      ],
      description:
        "Google & Meta Click-to-WhatsApp acquisition, bilingual Arabic/English patient intake, and CRM booking pipelines for dental and aesthetic clinics in the UAE.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.asifdigital.agency" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://www.asifdigital.agency/services" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Clinic Lead Generation UAE",
          item: "https://www.asifdigital.agency/services/clinic-lead-generation-uae",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How does WhatsApp automation help dental and aesthetic clinics in the UAE?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Automated WhatsApp Cloud API workflows reply instantly in English or Arabic, share treatment scope and clinic location, collect preferred appointment times, and hand qualified bookings to your reception team before the patient moves on to another clinic.",
          },
        },
        {
          "@type": "Question",
          name: "Do we pay commission per patient booked?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Asif Digital builds and configures your acquisition and WhatsApp intake infrastructure with zero commission per patient and full ownership of your ad accounts, landing pages, and patient inquiry data.",
          },
        },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ClinicLeadGenUae />
    </>
  );
}
