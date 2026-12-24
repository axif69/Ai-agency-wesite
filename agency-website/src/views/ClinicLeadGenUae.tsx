"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Clock,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
  CalendarCheck,
  TrendingUp,
  Users,
  Stethoscope,
} from "lucide-react";

const WA_LINK =
  "https://wa.me/971545866094?text=Hi%20Asif%20Digital,%20we%20run%20a%20clinic%20in%20the%20UAE%20and%20want%20to%20discuss%20automated%20patient%20lead%20generation%20and%20WhatsApp%20booking.";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.55, ease: "easeOut" },
};

const FAQS = [
  {
    q: "How does WhatsApp automation help dental and aesthetic clinics in the UAE?",
    a: "Patients inquiring about implants, veneers, Invisalign, laser, or dermatology treatments typically message multiple clinics at once on WhatsApp. Automated WhatsApp Cloud API workflows reply instantly in English or Arabic, share treatment scope and clinic location, collect preferred appointment times, and hand qualified bookings to your reception team before the patient moves on to another clinic.",
  },
  {
    q: "Is automated patient intake suitable for both Dubai and Sharjah clinics?",
    a: "Yes. We configure bilingual English and Arabic conversational flows tailored to each clinic's treatment menu, doctor availability, consultation fees, and location across Dubai, Sharjah, and Abu Dhabi.",
  },
  {
    q: "Do you replace our reception staff or work alongside them?",
    a: "It works alongside your front desk. Automation handles after-hours inquiries, instant first responses, repetitive FAQ questions (location, timings, parking, consultation process), and structured follow-ups—so your reception team focuses on confirming high-intent patients and in-clinic care.",
  },
  {
    q: "Which ad channels work best for high-ticket clinic treatments in the UAE?",
    a: "High-intent Google Search captures patients actively searching for specific procedures (such as dental implants Dubai or aesthetic clinic Sharjah), while Meta Click-to-WhatsApp ads drive volume for veneers, skincare, and seasonal offers. Connecting both channels to structured CRM tracking ensures reporting measures actual booked consultations rather than raw clicks.",
  },
  {
    q: "Can inquiries sync directly into our existing CRM or booking spreadsheet?",
    a: "Yes. We integrate inquiry capture with REST/webhook-enabled CRMs, custom lead dashboards, or structured Google Sheets/Odoo pipelines so your clinic manager can see every lead's source, treatment interest, response status, and booking outcome.",
  },
  {
    q: "Do we pay commission per patient booked?",
    a: "No. Asif Digital builds and configures your acquisition and WhatsApp intake infrastructure with zero commission per patient and full ownership of your ad accounts, landing pages, and patient inquiry data.",
  },
];

export default function ClinicLeadGenUae() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-emerald-500/30">
      {/* HERO */}
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-24 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.12),transparent_55%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-[11px] uppercase tracking-widest font-medium mb-8"
          >
            <Stethoscope className="w-3.5 h-3.5" />
            Dental &amp; Aesthetic Clinics • Dubai, Sharjah &amp; Abu Dhabi
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.08] tracking-tight mb-6 max-w-4xl"
          >
            AI Lead Generation &amp; WhatsApp Booking for{" "}
            <span className="text-emerald-400">UAE Clinics.</span>
          </motion.h1>

          {/* AEO Direct-Answer Summary */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="text-lg md:text-xl text-white/75 font-light leading-relaxed max-w-3xl mb-10"
          >
            Asif Digital builds Google &amp; Meta Click-to-WhatsApp acquisition funnels,
            bilingual Arabic/English automated patient intake, and CRM booking pipelines
            for dental, dermatology, and aesthetic clinics across the UAE—turning missed
            after-hours messages into confirmed consultations with zero per-patient commission.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/free-growth-audit"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white text-black font-medium text-sm hover:bg-emerald-400 transition-colors"
            >
              Request Free Clinic Growth Audit <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-white/20 text-white font-medium text-sm hover:border-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <Phone className="w-4 h-4" /> Discuss on WhatsApp (+971 54 586 6094)
            </a>
          </motion.div>
        </div>
      </section>

      {/* CORE PROBLEMS SOLVED */}
      <section className="px-6 md:px-12 py-16 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="mb-12 max-w-2xl">
            <span className="text-[11px] uppercase tracking-widest text-emerald-400 font-medium">
              Why UAE Clinics Lose Paid Ad Leads
            </span>
            <h2 className="text-3xl md:text-4xl font-serif mt-3">
              The gap isn&apos;t demand—it&apos;s response speed.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Clock,
                title: "Missed After-Hours Messages",
                desc: "Patients browse treatments after 8 PM and on weekends. Unanswered WhatsApp inquiries cool off before reception opens the next morning.",
              },
              {
                icon: MessageSquare,
                title: "Repetitive Manual Replies",
                desc: "Front-desk teams spend hours re-typing location pins, consultation details, and treatment options instead of confirming booked chairs.",
              },
              {
                icon: TrendingUp,
                title: "Blind Ad Attribution",
                desc: "Agencies report clicks and raw messages instead of showing which campaigns actually produced qualified consultations and revenue.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="p-7 rounded-3xl border border-white/10 bg-white/[0.02] hover:border-emerald-500/40 transition-colors"
                >
                  <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-serif mb-2">{item.title}</h3>
                  <p className="text-sm text-white/65 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 md:px-12 py-16 border-t border-white/10 bg-white/[0.015]">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="mb-12 max-w-2xl">
            <span className="text-[11px] uppercase tracking-widest text-emerald-400 font-medium">
              System Architecture
            </span>
            <h2 className="text-3xl md:text-4xl font-serif mt-3">
              From ad click to confirmed consultation in 4 steps.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: "01",
                icon: Sparkles,
                title: "Targeted Capture",
                desc: "Google Search for high-intent treatments (implants, veneers, Invisalign) and Meta Click-to-WhatsApp campaigns.",
              },
              {
                step: "02",
                icon: MessageSquare,
                title: "Instant WhatsApp Intake",
                desc: "Official WhatsApp Cloud API greets the patient in English or Arabic and captures treatment interest and preferred timing.",
              },
              {
                step: "03",
                icon: Users,
                title: "CRM Lead Tagging",
                desc: "Every inquiry is logged with source, service category, and intent level—no scattered personal WhatsApp chats.",
              },
              {
                step: "04",
                icon: CalendarCheck,
                title: "Human Handoff & Booking",
                desc: "Your coordinator receives a clean brief ready to confirm the slot, with automated reminders to reduce no-shows.",
              },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.step}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="p-6 rounded-3xl border border-white/10 bg-[#080808]"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs text-emerald-400">{s.step}</span>
                    <Icon className="w-4 h-4 text-white/50" />
                  </div>
                  <h3 className="text-lg font-serif mb-2">{s.title}</h3>
                  <p className="text-sm text-white/65 leading-relaxed">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AEO COMPARISON TABLE */}
      <section className="px-6 md:px-12 py-16 border-t border-white/10">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp} className="mb-10">
            <span className="text-[11px] uppercase tracking-widest text-emerald-400 font-medium">
              Direct Comparison
            </span>
            <h2 className="text-3xl md:text-4xl font-serif mt-3">
              Manual clinic follow-up vs. automated WhatsApp intake.
            </h2>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.02]"
          >
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 text-white/60 text-xs uppercase tracking-wider">
                  <th className="py-4 px-6 font-medium">Factor</th>
                  <th className="py-4 px-6 font-medium">Manual Reception</th>
                  <th className="py-4 px-6 font-medium text-emerald-400">
                    Asif Digital Clinic System
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-white/80">
                <tr>
                  <td className="py-4 px-6 font-medium">After-Hours Response</td>
                  <td className="py-4 px-6 text-white/55">Next morning (lost intent)</td>
                  <td className="py-4 px-6 text-emerald-300">Instant bilingual reply via WhatsApp API</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-medium">Lead Qualification</td>
                  <td className="py-4 px-6 text-white/55">Back-and-forth manual typing</td>
                  <td className="py-4 px-6 text-emerald-300">Structured treatment &amp; timing intake</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-medium">Inquiry Ownership</td>
                  <td className="py-4 px-6 text-white/55">Scattered across staff phones</td>
                  <td className="py-4 px-6 text-emerald-300">Centralized CRM / dashboard ownership</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-medium">Commission Model</td>
                  <td className="py-4 px-6 text-white/55">N/A or per-lead broker fees</td>
                  <td className="py-4 px-6 text-emerald-300">0% commission on booked patients</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-medium">Campaign Reporting</td>
                  <td className="py-4 px-6 text-white/55">Clicks &amp; raw message counts</td>
                  <td className="py-4 px-6 text-emerald-300">Ad source tied to booking outcomes</td>
                </tr>
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* TREATMENTS & EMIRATES */}
      <section className="px-6 md:px-12 py-16 border-t border-white/10 bg-white/[0.015]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          <motion.div {...fadeUp} className="p-8 rounded-3xl border border-white/10 bg-[#080808]">
            <h3 className="text-2xl font-serif mb-5">High-Value Clinic Niches We Support</h3>
            <ul className="space-y-3 text-sm text-white/75">
              {[
                "Dental implants, veneers & smile makeovers",
                "Invisalign & orthodontics consultations",
                "Dermatology, HydraFacial & skin rejuvenation",
                "Laser hair removal & aesthetic packages",
                "Physiotherapy & specialist medical centers",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...fadeUp} className="p-8 rounded-3xl border border-white/10 bg-[#080808]">
            <h3 className="text-2xl font-serif mb-5">Built for UAE Clinic Operations</h3>
            <p className="text-sm text-white/70 leading-relaxed mb-5">
              Based in Muwaileh Commercial, Sharjah, Asif Digital designs patient acquisition
              and automation systems for clinics across Dubai, Sharjah, and Abu Dhabi.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-300 mb-6">
              <ShieldCheck className="w-4 h-4" />
              100% ownership of your ad accounts, landing pages, and inquiry data
            </div>
            <div className="flex flex-wrap gap-3 text-xs">
              <Link href="/ai-chatbots-dubai" className="text-white/70 hover:text-emerald-300 underline underline-offset-4">
                WhatsApp AI Chatbots Dubai
              </Link>
              <Link href="/custom-crm-development-dubai" className="text-white/70 hover:text-emerald-300 underline underline-offset-4">
                Custom CRM Development Dubai
              </Link>
              <Link href="/ai-marketing-dubai" className="text-white/70 hover:text-emerald-300 underline underline-offset-4">
                AI Marketing Agency Dubai
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 md:px-12 py-16 border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <motion.div {...fadeUp} className="mb-10">
            <span className="text-[11px] uppercase tracking-widest text-emerald-400 font-medium">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-serif mt-3">
              Common questions from UAE clinic owners.
            </h2>
          </motion.div>

          <div className="space-y-4">
            {FAQS.map((faq) => (
              <motion.div
                key={faq.q}
                {...fadeUp}
                className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]"
              >
                <h3 className="text-base font-medium text-white mb-2">{faq.q}</h3>
                <p className="text-sm text-white/65 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 md:px-12 py-20 border-t border-white/10">
        <motion.div
          {...fadeUp}
          className="max-w-4xl mx-auto text-center p-10 md:p-14 rounded-[2rem] border border-emerald-500/20 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.10),transparent_70%)]"
        >
          <h2 className="text-3xl md:text-5xl font-serif mb-4">
            Stop losing patient inquiries after hours.
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
            Book a free clinic growth audit and we&apos;ll map out your ad-to-WhatsApp
            intake flow, response gaps, and CRM tracking setup.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/free-growth-audit"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white text-black font-medium text-sm hover:bg-emerald-400 transition-colors"
            >
              Get Free Clinic Audit <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-white/20 text-white font-medium text-sm hover:border-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <Phone className="w-4 h-4" /> WhatsApp Asif Digital
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
