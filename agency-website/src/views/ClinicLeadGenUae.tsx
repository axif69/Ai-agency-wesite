"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  Check,
  CheckCheck,
  Clock,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
  CalendarCheck,
  TrendingUp,
  Users,
  Stethoscope,
  Megaphone,
  Bot,
  Database,
  LayoutDashboard,
} from "lucide-react";

const WA_LINK =
  "https://wa.me/971545866094?text=Hi%20Asif%20Digital,%20we%20run%20a%20clinic%20in%20the%20UAE%20and%20want%20to%20discuss%20automated%20patient%20lead%20generation%20and%20WhatsApp%20booking.";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.5, ease: "easeOut" },
};

const WORKFLOW_STEPS = [
  { icon: Megaphone, label: "Google / Meta Ads", sub: "High-intent search & Click-to-WhatsApp" },
  { icon: MessageSquare, label: "WhatsApp API", sub: "Instant EN/AR welcome message" },
  { icon: Bot, label: "AI Qualification", sub: "Treatment, branch & preferred slot" },
  { icon: Database, label: "CRM Pipeline", sub: "Tagged lead & SLA tracking" },
  { icon: CalendarCheck, label: "Appointment", sub: "Reception confirms & reminds" },
];

const CRM_ROWS = [
  {
    patient: "Patient #1042",
    treatment: "Dental Implants",
    branch: "Dubai Marina",
    source: "Google Search",
    status: "Confirmed",
    slot: "Thu, 4:30 PM",
    badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  },
  {
    patient: "Patient #1043",
    treatment: "Invisalign Consultation",
    branch: "Sharjah (Aljada)",
    source: "Meta Click-to-WA",
    status: "Slot Proposed",
    slot: "Fri, 11:00 AM",
    badge: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  },
  {
    patient: "Patient #1044",
    treatment: "HydraFacial & Skin",
    branch: "Jumeirah",
    source: "Instagram Ad",
    status: "Qualified",
    slot: "Awaiting Callback",
    badge: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  },
  {
    patient: "Patient #1045",
    treatment: "Porcelain Veneers",
    branch: "Business Bay",
    source: "Google Search",
    status: "Follow-Up",
    slot: "Next Reminder Sent",
    badge: "bg-white/10 text-white/75 border-white/20",
  },
];

const CLINIC_EXAMPLES = [
  {
    title: "Dental Clinics",
    subtitle: "Implants, Veneers, Invisalign",
    image: "/images/clinic/dental-clinic.jpg",
    alt: "Modern luxury dental clinic treatment room in Dubai with dark charcoal finishes and subtle emerald lighting",
    asks: "Price range, installment options, doctor experience, consultation availability.",
    automated: "Shares treatment overview, asks single vs. full-arch interest, captures branch & preferred day.",
    handoff: "Coordinator receives a structured brief ready to confirm the dental exam slot.",
  },
  {
    title: "Dermatology Clinics",
    subtitle: "Acne, Pigmentation, Skin Checks",
    image: "/images/clinic/dermatology-clinic.jpg",
    alt: "Upscale UAE dermatology clinic interior with dark marble reception desk and calm emerald ambient lighting",
    asks: "Which specialist treats their concern, insurance vs. self-pay, evening timings.",
    automated: "Routes concern type, confirms self-pay/consultation policy, shares location pin & timings.",
    handoff: "Front desk confirms the dermatologist appointment without repetitive back-and-forth.",
  },
  {
    title: "Aesthetic Clinics",
    subtitle: "Laser, HydraFacial, Injectables",
    image: "/images/clinic/aesthetic-clinic.jpg",
    alt: "Luxury aesthetic and laser skincare clinic suite in Dubai with dark obsidian walls and minimalist treatment bed",
    asks: "Package offers, session count, male/female practitioner preference, weekend slots.",
    automated: "Qualifies package interest, captures gender/time preference, logs campaign source.",
    handoff: "Sales coordinator follows up with exact availability and appointment reminders.",
  },
];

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
    <div className="min-h-screen bg-[#050505] text-white selection:bg-emerald-500/30 overflow-x-hidden">
      {/* HERO */}
      <section className="relative pt-24 pb-16 md:pt-36 md:pb-24 px-5 sm:px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.12),transparent_55%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-[11px] uppercase tracking-widest font-medium mb-6"
            >
              <Stethoscope className="w-3.5 h-3.5 shrink-0" />
              Dental, Dermatology &amp; Aesthetic Clinics • UAE
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="text-4xl sm:text-5xl md:text-6xl font-serif leading-[1.08] tracking-tight mb-5"
            >
              AI Lead Generation &amp; WhatsApp Booking for{" "}
              <span className="text-emerald-400">UAE Clinics.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-base sm:text-lg text-white/75 font-light leading-relaxed max-w-2xl mb-8"
            >
              Asif Digital builds Google &amp; Meta Click-to-WhatsApp acquisition funnels,
              bilingual Arabic/English patient intake, and CRM booking pipelines for dental,
              dermatology, and aesthetic clinics across Dubai, Sharjah, and Abu Dhabi—with
              zero per-patient commission.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="flex flex-col sm:flex-row gap-3.5"
            >
              <Link
                href="/free-growth-audit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-black font-medium text-sm hover:bg-emerald-400 transition-colors"
              >
                Request Free Clinic Growth Audit <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/20 text-white font-medium text-sm hover:border-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <Phone className="w-4 h-4" /> WhatsApp (+971 54 586 6094)
              </a>
            </motion.div>
          </div>

          {/* WHATSAPP PATIENT QUALIFICATION DEMO */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="rounded-[2rem] border border-white/15 bg-[#0b1110] p-4 shadow-2xl shadow-emerald-950/30">
              <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/10 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300 text-xs font-semibold">
                    WA
                  </div>
                  <div>
                    <div className="text-xs font-medium text-white">Clinic Intake Assistant</div>
                    <div className="text-[10px] text-emerald-400">WhatsApp Cloud API • Online</div>
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-wider text-white/45 font-mono">
                  Illustrative
                </span>
              </div>

              <div className="space-y-3 text-xs leading-relaxed px-1">
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-emerald-600/25 border border-emerald-500/30 px-3.5 py-2.5 text-white/90">
                  Hi, I saw your ad for dental implants. Do you have slots in Dubai this week?
                  <div className="flex items-center justify-end gap-1 text-[10px] text-emerald-300/70 mt-1">
                    9:42 PM <CheckCheck className="w-3 h-3" />
                  </div>
                </div>

                <div className="mr-auto max-w-[88%] rounded-2xl rounded-tl-sm bg-white/[0.06] border border-white/10 px-3.5 py-2.5 text-white/85">
                  Welcome! Yes, we have consultation slots available. Is this for a single implant
                  or multiple teeth? You can reply in English or العربية.
                  <div className="text-[10px] text-white/40 mt-1">9:42 PM • Instant reply</div>
                </div>

                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-emerald-600/25 border border-emerald-500/30 px-3.5 py-2.5 text-white/90">
                  Single tooth. Thursday afternoon works best.
                  <div className="flex items-center justify-end gap-1 text-[10px] text-emerald-300/70 mt-1">
                    9:43 PM <CheckCheck className="w-3 h-3" />
                  </div>
                </div>

                <div className="mr-auto max-w-[88%] rounded-2xl rounded-tl-sm bg-white/[0.06] border border-white/10 px-3.5 py-2.5 text-white/85">
                  Got it—I&apos;ve logged your request for a single-implant consultation on
                  Thursday afternoon. Our reception coordinator will confirm your exact time
                  first thing tomorrow morning.
                  <div className="text-[10px] text-emerald-400/90 mt-1.5 font-mono">
                    ✓ Synced to CRM → Status: Qualified
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-white/40 text-center mt-3.5 px-2">
                Illustrative conversation example showing how automated patient intake works.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* VISUAL WORKFLOW BAR */}
      <section className="px-5 sm:px-6 md:px-12 py-14 border-t border-white/10 bg-white/[0.015]">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="mb-8 text-center">
            <span className="text-[11px] uppercase tracking-widest text-emerald-400 font-medium">
              End-to-End Patient Flow
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif mt-2">
              Google/Meta Ads → WhatsApp → AI Qualification → CRM → Appointment
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-stretch">
            {WORKFLOW_STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.label}
                  {...fadeUp}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                  className="relative flex flex-col items-center text-center p-5 rounded-2xl border border-white/10 bg-[#080808]"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mb-3">
                    <Icon className="w-4.5 h-4.5 text-emerald-400" />
                  </div>
                  <div className="text-sm font-medium text-white">{step.label}</div>
                  <div className="text-xs text-white/55 mt-1 leading-snug">{step.sub}</div>
                  {i < WORKFLOW_STEPS.length - 1 && (
                    <>
                      <ArrowRight className="hidden md:block w-4 h-4 text-emerald-400/70 absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 bg-[#050505] rounded-full" />
                      <ArrowDown className="md:hidden w-4 h-4 text-emerald-400/70 mt-3" />
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CRM DASHBOARD MOCKUP */}
      <section className="px-5 sm:px-6 md:px-12 py-16 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-widest text-emerald-400 font-medium flex items-center gap-1.5">
                <LayoutDashboard className="w-3.5 h-3.5" /> Lead &amp; Appointment Tracking
              </span>
              <h2 className="text-3xl md:text-4xl font-serif mt-2">
                Every inquiry in one clear clinic pipeline.
              </h2>
            </div>
            <span className="inline-flex items-center px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.04] text-[11px] text-white/65 font-mono">
              Illustrative interface mockup — not live client data
            </span>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="rounded-3xl border border-white/15 bg-[#090909] overflow-hidden"
          >
            <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-white/[0.02]">
              <div className="flex items-center gap-2 text-xs text-white/75 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Clinic Lead Pipeline View (Sample Layout)
              </div>
              <div className="flex items-center gap-2 text-[11px] text-white/45 font-mono">
                Filter: All Branches • Last 7 Days
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm min-w-[640px]">
                <thead>
                  <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-white/50">
                    <th className="py-3.5 px-5 font-medium">Inquiry</th>
                    <th className="py-3.5 px-5 font-medium">Treatment</th>
                    <th className="py-3.5 px-5 font-medium">Branch</th>
                    <th className="py-3.5 px-5 font-medium">Source</th>
                    <th className="py-3.5 px-5 font-medium">Status</th>
                    <th className="py-3.5 px-5 font-medium">Next Step</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {CRM_ROWS.map((row) => (
                    <tr key={row.patient} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3.5 px-5 font-mono text-xs text-white/70">{row.patient}</td>
                      <td className="py-3.5 px-5 font-medium text-white">{row.treatment}</td>
                      <td className="py-3.5 px-5 text-white/70">{row.branch}</td>
                      <td className="py-3.5 px-5 text-white/60 text-xs">{row.source}</td>
                      <td className="py-3.5 px-5">
                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs border ${row.badge}`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-white/70 text-xs">{row.slot}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CLINIC-SPECIFIC EXAMPLES */}
      <section className="px-5 sm:px-6 md:px-12 py-16 border-t border-white/10 bg-white/[0.015]">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="mb-10 max-w-2xl">
            <span className="text-[11px] uppercase tracking-widest text-emerald-400 font-medium">
              Practical Workflows by Specialty
            </span>
            <h2 className="text-3xl md:text-4xl font-serif mt-2">
              Tailored intake for dental, dermatology &amp; aesthetic clinics.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLINIC_EXAMPLES.map((c, idx) => (
              <motion.div
                key={c.title}
                {...fadeUp}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-3xl border border-white/10 bg-[#080808] overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full border-b border-white/10 overflow-hidden bg-black">
                  <Image
                    src={c.image}
                    alt={c.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/70 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute bottom-2.5 right-3 text-[10px] font-mono uppercase tracking-wider text-white/60">
                    Editorial Illustration
                  </span>
                </div>
                <div className="p-7 flex flex-col gap-4 flex-1">
                  <div>
                    <h3 className="text-xl font-serif text-white">{c.title}</h3>
                    <p className="text-xs text-emerald-400 mt-1">{c.subtitle}</p>
                  </div>
                  <div className="space-y-3 text-sm leading-relaxed">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-white/45 block mb-0.5">
                        Common Questions
                      </span>
                      <p className="text-white/70">{c.asks}</p>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-white/45 block mb-0.5">
                        Automated Step
                      </span>
                      <p className="text-white/75">{c.automated}</p>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-emerald-400/80 block mb-0.5">
                        Reception Handoff
                      </span>
                      <p className="text-white/80">{c.handoff}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE PROBLEMS SOLVED */}
      <section className="px-5 sm:px-6 md:px-12 py-16 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="mb-10 max-w-2xl">
            <span className="text-[11px] uppercase tracking-widest text-emerald-400 font-medium">
              Why UAE Clinics Lose Paid Ad Leads
            </span>
            <h2 className="text-3xl md:text-4xl font-serif mt-2">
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
                desc: "Agencies report clicks and raw messages instead of showing which campaigns actually produced qualified consultations.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  {...fadeUp}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="p-7 rounded-3xl border border-white/10 bg-white/[0.02]"
                >
                  <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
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

      {/* AEO COMPARISON TABLE */}
      <section className="px-5 sm:px-6 md:px-12 py-16 border-t border-white/10 bg-white/[0.015]">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp} className="mb-8">
            <span className="text-[11px] uppercase tracking-widest text-emerald-400 font-medium">
              Direct Comparison
            </span>
            <h2 className="text-3xl md:text-4xl font-serif mt-2">
              Manual clinic follow-up vs. automated WhatsApp intake.
            </h2>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="overflow-x-auto rounded-3xl border border-white/10 bg-[#080808]"
          >
            <table className="w-full text-left border-collapse text-sm min-w-[560px]">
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
                  <td className="py-4 px-6 text-white/55">Per-lead broker fees</td>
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

      {/* WHAT'S INCLUDED & TRUST */}
      <section className="px-5 sm:px-6 md:px-12 py-16 border-t border-white/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div {...fadeUp} className="p-8 rounded-3xl border border-white/10 bg-[#080808]">
            <h3 className="text-2xl font-serif mb-5">What&apos;s Included in the Setup</h3>
            <ul className="space-y-3 text-sm text-white/75">
              {[
                "Treatment-specific Google Search & Meta Click-to-WhatsApp campaign structure",
                "Official WhatsApp Cloud API bilingual (English & Arabic) intake flows",
                "Dedicated conversion-focused landing page for your core treatments",
                "Centralized CRM / dashboard pipeline for lead status & booking handoff",
                "GA4, Meta CAPI & Google Ads conversion tracking configuration",
                "Reception handover guide so your team works smoothly from day one",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...fadeUp} className="rounded-3xl border border-white/10 bg-[#080808] overflow-hidden flex flex-col">
            <div className="relative aspect-[16/9] w-full border-b border-white/10 overflow-hidden bg-black">
              <Image
                src="/images/clinic/patient-consultation.jpg"
                alt="Doctor consulting with a patient using a tablet inside a modern upscale UAE clinic"
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-transparent to-transparent pointer-events-none" />
              <span className="absolute bottom-3 right-4 text-[10px] font-mono uppercase tracking-wider text-white/60">
                Editorial Illustration
              </span>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-serif mb-4">Built for UAE Clinic Operations</h3>
              <p className="text-sm text-white/70 leading-relaxed mb-5">
                Asif Digital Agency is based in Muwaileh Commercial, Sharjah, and engineers
                patient acquisition and WhatsApp intake systems for clinics across Dubai,
                Sharjah, and Abu Dhabi. You retain full ownership of your ad accounts,
                landing pages, and inquiry data—with no lock-in or per-patient commission.
              </p>
              <div className="flex items-center gap-2 text-xs text-emerald-300 mb-6">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                Direct engineering access • Zero commission • Full code &amp; data ownership
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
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
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 sm:px-6 md:px-12 py-16 border-t border-white/10 bg-white/[0.015]">
        <div className="max-w-4xl mx-auto">
          <motion.div {...fadeUp} className="mb-10">
            <span className="text-[11px] uppercase tracking-widest text-emerald-400 font-medium">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-serif mt-2">
              Common questions from UAE clinic owners.
            </h2>
          </motion.div>

          <div className="space-y-4">
            {FAQS.map((faq) => (
              <motion.div
                key={faq.q}
                {...fadeUp}
                className="p-6 rounded-2xl border border-white/10 bg-[#080808]"
              >
                <h3 className="text-base font-medium text-white mb-2">{faq.q}</h3>
                <p className="text-sm text-white/65 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 sm:px-6 md:px-12 py-20 border-t border-white/10">
        <motion.div
          {...fadeUp}
          className="max-w-4xl mx-auto text-center p-8 sm:p-12 md:p-14 rounded-[2rem] border border-emerald-500/20 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.10),transparent_70%)]"
        >
          <h2 className="text-3xl md:text-5xl font-serif mb-4">
            Stop losing patient inquiries after hours.
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
            Book a free clinic growth audit and we&apos;ll map out your ad-to-WhatsApp
            intake flow, response gaps, and CRM tracking setup.
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5 justify-center">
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
