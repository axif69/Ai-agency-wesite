"use client";
import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight, Shield, Zap, Globe, Database, Cog, Search,
  BarChart3, TrendingUp, Monitor, MessageSquare,
  Target, Cpu, Network, Lock, Sparkles, Languages,
  Rocket, Layers, PieChart, Users, Building2, UserPlus,
  Mail, Phone, Share2, MousePointer2, Bot, CheckCircle2,
  ChevronDown, HelpCircle, Check, AlertCircle, RefreshCw,
  Clock, Award, Sliders, Briefcase, FileCheck, DollarSign,
  Workflow, GitFork, KeyRound, Terminal, Eye, ShieldAlert,
  Server, FileText, CheckCheck, ArrowUpRight, CheckCircle,
  ExternalLink, Layers3, SlidersHorizontal, AlertTriangle,
  FolderGit2, Activity, Wrench
} from "lucide-react";
import Link from "next/link";

export default function AiAutomationDubai() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  // Scoping Estimator State
  const [departments, setDepartments] = useState(3);
  const [weeklyTasks, setWeeklyTasks] = useState(450);
  const [minsPerTask, setMinsPerTask] = useState(15);
  const [automatableShare, setAutomatableShare] = useState(60); // %

  const monthlyTasks = weeklyTasks * 4.33;
  const addressableMonthlyHours = Math.round((monthlyTasks * minsPerTask * (automatableShare / 100)) / 60);

  const getScopeTier = () => {
    if (departments <= 2 && weeklyTasks < 300) {
      return {
        name: "Targeted Workflow Automation",
        desc: "Focused single-department integration (such as inbound enquiry routing or invoice data extraction) with standard API connectors and basic approval gates.",
        complexity: "Standard Scope",
        indicativeCost: "AED 2,500 – 4,500",
        timeline: "1–2 Weeks"
      };
    }
    if (departments <= 4 && weeklyTasks < 1000) {
      return {
        name: "Cross-Departmental Pipeline Integration",
        desc: "Multi-system data orchestration connecting sales, operations, and finance with human-in-the-loop exception queues and structured audit logging.",
        complexity: "Mid-Market Scope",
        indicativeCost: "AED 5,000 – 12,000",
        timeline: "2–4 Weeks"
      };
    }
    return {
      name: "Enterprise Process Orchestration",
      desc: "Multi-entity architecture coordinating CRM and ERP states, document intelligence pipelines, custom tool-calling agents, and dedicated private cloud deployment.",
      complexity: "Enterprise Scope",
      indicativeCost: "AED 15,000 – 35,000+",
      timeline: "4–6 Weeks"
    };
  };

  const currentScope = getScopeTier();

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "What does an AI automation agency actually build for businesses in Dubai?",
      a: "An AI automation agency engineers custom software integrations and workflow pipelines that eliminate repetitive manual data entry between business tools. Rather than deploying fragile, one-off consumer scripts, we build resilient backend middleware, schema-validated document extraction engines, CRM/ERP synchronization layers, and human-supervised operational workflows that connect customer touchpoints to your core databases."
    },
    {
      q: "How does engineered enterprise automation differ from basic Zapier or Make setups?",
      a: "Basic no-code tools are useful for simple, linear notifications, but they often lack schema enforcement, granular retry queues, and automated dead-letter alerting when third-party APIs change. Asif Digital engineers multi-system pipelines using structured code, asynchronous message queues, data validation, exception logging, and role-based human approval checkpoints for sensitive business operations."
    },
    {
      q: "Which CRMs, ERPs, and software platforms can you connect with?",
      a: "We integrate with any modern business application that provides accessible REST APIs, GraphQL endpoints, webhooks, or structured data imports. Common integrations include HubSpot, Salesforce, Zoho CRM, Microsoft Dynamics 365, SAP, NetSuite, QuickBooks, Xero, and the Meta WhatsApp Business Cloud API. Connectivity depends on whether your organization's active vendor subscription plan includes API permissions."
    },
    {
      q: "What is the standard workflow architecture of an automated process?",
      a: "Every automation follows a strict 5-stage pipeline: (1) Trigger — an event such as an inbound webhook, form submission, email arrival, or uploaded PDF; (2) Validation — schema verification, E.164 phone formatting, and deduplication against existing records; (3) Processing — business logic, AI extraction, or conditional classification; (4) Destination Ingestion — updating records in your CRM, ERP, or messaging platform; and (5) Exception Handling — queuing failed payloads with exponential retries and notifying operations coordinators if human intervention is required."
    },
    {
      q: "What is included in an automation engagement with Asif Digital?",
      a: "Each engagement includes initial workflow discovery and technical scoping, API documentation review, custom middleware engineering, schema validation, human approval checkpoint configuration, end-to-end sandbox testing, production deployment, staff walkthrough documentation, and code repository handover."
    },
    {
      q: "What technical prerequisites and access does the client need to provide?",
      a: "Clients need to provide administrative access or API credentials for the target software platforms (CRM, ERP, messaging tools), representative sample data (such as sample invoices or lead forms for schema mapping), and designated operational points of contact to verify business logic rules and approval thresholds."
    },
    {
      q: "How is data privacy handled under UAE regulations?",
      a: "Pipelines are architected following UAE Federal Decree-Law No. 45 of 2021 on Personal Data Protection (PDPL) principles. We enforce TLS-encrypted data transit, encrypted API secret vaulting, least-privilege token permissions, and direct routing into your private CRM/ERP databases without third-party data monetization. Cloud hosting can be configured in UAE-based data centers (e.g., AWS or Azure UAE regions) when required."
    },
    {
      q: "What ongoing maintenance and support is required after deployment?",
      a: "Ongoing considerations include monitoring third-party API version deprecations, updating validation schemas when forms or ERP fields change, and reviewing delivery logs. We provide full documentation and repository handover so your in-house team can maintain the code, alongside optional maintenance retainers for continuous monitoring and feature expansion."
    }
  ];

  return (
    <div ref={containerRef} className="bg-[#050505] min-h-screen text-white pt-24 selection:bg-white/30 font-sans">
      
      {/* ── 1. Hero Section with Grounded Agency Definition ── */}
      <section className="relative px-6 pt-12 pb-20 md:pt-20 md:pb-28 max-w-6xl mx-auto overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-emerald-500/10 via-cyan-500/10 to-transparent blur-[120px] pointer-events-none -z-10" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6 max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-xs font-mono tracking-widest text-emerald-400 uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Commercial Systems &amp; Workflow Engineering • Dubai, UAE</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif tracking-tight leading-[1.12] text-white">
            AI Automation Agency in Dubai
          </h1>

          <p className="text-lg md:text-xl text-white/75 font-light max-w-3xl mx-auto leading-relaxed">
            Full-stack AI automation services in Dubai. We engineer custom business workflow automation, AI-powered CRM and ERP integrations, WhatsApp Business automation, and human-supervised operational pipelines for UAE organizations.
          </p>

          {/* Definition Clarification Card */}
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm text-left max-w-3xl mx-auto mt-6">
            <div className="flex items-start gap-4">
              <Layers3 className="w-6 h-6 text-emerald-400 shrink-0 mt-1" />
              <div className="space-y-2">
                <h3 className="text-sm font-mono uppercase tracking-wider text-white/90">How Asif Digital Automates Business Operations With AI in Dubai</h3>
                <p className="text-sm text-white/70 font-light leading-relaxed">
                  Based in the UAE, Asif Digital is a Dubai-serving AI automation agency helping companies replace repetitive manual handoffs with reliable software pipelines. We engineer custom API middleware, <Link href="/custom-crm-development-dubai" className="text-emerald-400 hover:underline font-medium">AI-powered CRM pipelines</Link>, ERP synchronization, and official Meta WhatsApp Cloud API workflows with schema validation and human-in-the-loop oversight.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/free-growth-audit"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-black font-medium hover:bg-white/90 transition shadow-lg shadow-white/10 text-sm"
            >
              <span>Request Operational Audit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/971545866094?text=Hello%20Asif%20Digital%20team,%20we%20would%20like%20to%20discuss%20an%20AI%20automation%20project%20for%20our%20operations."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/15 bg-white/[0.04] text-white hover:bg-white/10 transition text-sm font-medium"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>Discuss Scope on WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="text-white/60 hover:text-white px-4 py-3.5 font-mono uppercase tracking-widest text-xs transition-colors"
            >
              Submit Custom RFP &rarr;
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ── 1.5. Transparent Commercial Tiers & Deliverables Matrix (Dubai Market 2026) ── */}
      <section className="py-14 px-6 max-w-6xl mx-auto border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">Transparent Pricing &amp; Scope</span>
          <h2 className="text-2xl md:text-4xl font-serif">Dubai AI Automation Investment &amp; Deliverables</h2>
          <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">
            Transparent fixed-scope tiers designed for UAE commercial enterprises. No ambiguous retainers, no recurring license markups, and full ownership of your code.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tier 1 */}
          <div className="p-7 rounded-2xl border border-white/10 bg-white/[0.02] flex flex-col justify-between hover:border-white/20 transition-all">
            <div className="space-y-4">
              <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20 inline-block">
                Focused Systems
              </span>
              <h3 className="text-xl font-serif text-white">Targeted Workflow Automation</h3>
              <div className="text-2xl md:text-3xl font-serif text-white pt-1">
                From AED 2,500 <span className="text-xs font-sans text-white/50 block font-light">to AED 4,500 / fixed scope</span>
              </div>
              <p className="text-xs text-white/70 font-light leading-relaxed">
                Ideal for automating a single high-friction operational bottleneck: inbound WhatsApp lead capture, E.164 phone normalization, and direct CRM intake.
              </p>
              <ul className="space-y-2 text-xs text-white/80 font-light pt-2">
                <li className="flex items-center gap-2">• Webhook listener &amp; schema validation</li>
                <li className="flex items-center gap-2">• Meta WhatsApp Business Cloud API setup</li>
                <li className="flex items-center gap-2">• Real-time staff notifications &amp; routing</li>
                <li className="flex items-center gap-2">• Indicative delivery: 1–2 weeks</li>
              </ul>
            </div>
            <div className="pt-6 mt-6 border-t border-white/10">
              <a
                href="https://wa.me/971545866094?text=Hi%20Asif%2C%20I'm%20interested%20in%20Targeted%20Workflow%20Automation%20(AED%202%2C500%20-%204%2C500)."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-white hover:text-black border border-white/10 text-xs font-semibold uppercase tracking-wider transition-all"
              >
                <span>Select Tier &amp; Scope</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Tier 2: Popular */}
          <div className="p-7 rounded-2xl border border-emerald-500/40 bg-gradient-to-b from-emerald-500/[0.06] to-transparent relative flex flex-col justify-between shadow-[0_0_40px_rgba(16,185,129,0.08)]">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20 inline-block">
                  Most Deployed
                </span>
                <span className="text-[10px] font-mono text-emerald-300 uppercase tracking-widest">Mid-Market</span>
              </div>
              <h3 className="text-xl font-serif text-white">Cross-Department Pipeline</h3>
              <div className="text-2xl md:text-3xl font-serif text-white pt-1">
                From AED 5,000 <span className="text-xs font-sans text-white/50 block font-light">to AED 12,000 / fixed scope</span>
              </div>
              <p className="text-xs text-white/70 font-light leading-relaxed">
                Connects sales, customer service, operations, and finance into an automated loop with automated document extraction and exception queues.
              </p>
              <ul className="space-y-2 text-xs text-white/80 font-light pt-2">
                <li className="flex items-center gap-2">• Multi-system sync (HubSpot, Zoho, Salesforce, SAP)</li>
                <li className="flex items-center gap-2">• Invoice &amp; contract data extraction (OCR / LLM)</li>
                <li className="flex items-center gap-2">• Human-in-the-loop exception review queue</li>
                <li className="flex items-center gap-2">• Automated retry queues with exponential backoff</li>
                <li className="flex items-center gap-2">• Indicative delivery: 2–4 weeks</li>
              </ul>
            </div>
            <div className="pt-6 mt-6 border-t border-white/10">
              <a
                href="https://wa.me/971545866094?text=Hi%20Asif%2C%20I'm%20interested%20in%20the%20Cross-Department%20Pipeline%20Integration%20tier."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-400 text-black hover:bg-emerald-300 text-xs font-semibold uppercase tracking-wider transition-all"
              >
                <span>Deploy Operational Stack</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Tier 3 */}
          <div className="p-7 rounded-2xl border border-white/10 bg-white/[0.02] flex flex-col justify-between hover:border-white/20 transition-all">
            <div className="space-y-4">
              <span className="text-[11px] font-mono uppercase tracking-wider text-white/70 bg-white/5 px-2.5 py-1 rounded border border-white/10 inline-block">
                Enterprise Autonomous
              </span>
              <h3 className="text-xl font-serif text-white">Full Process Orchestration</h3>
              <div className="text-2xl md:text-3xl font-serif text-white pt-1">
                From AED 15,000 <span className="text-xs font-sans text-white/50 block font-light">to AED 35,000+ / bespoke</span>
              </div>
              <p className="text-xs text-white/70 font-light leading-relaxed">
                Complete enterprise automation architecture including autonomous tool-calling agents, custom ERP integrations, and UAE private cloud deployment.
              </p>
              <ul className="space-y-2 text-xs text-white/80 font-light pt-2">
                <li className="flex items-center gap-2">• Autonomous B2B prospecting &amp; qualification agents</li>
                <li className="flex items-center gap-2">• Dedicated cloud tenancy (AWS UAE / Azure UAE / G42)</li>
                <li className="flex items-center gap-2">• UAE PDPL statutory compliance &amp; audit logging</li>
                <li className="flex items-center gap-2">• Full Git repository handover &amp; staff onboarding</li>
                <li className="flex items-center gap-2">• Indicative delivery: 4–6 weeks</li>
              </ul>
            </div>
            <div className="pt-6 mt-6 border-t border-white/10">
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-white hover:text-black border border-white/10 text-xs font-semibold uppercase tracking-wider transition-all"
              >
                <span>Request Enterprise RFP</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Specialist Discipline Navigation Router ── */}
      <section className="py-16 px-6 max-w-6xl mx-auto border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">Umbrella Navigation</span>
          <h2 className="text-2xl md:text-4xl font-serif">Specialist Automation Disciplines</h2>
          <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">
            Every organization faces unique operational friction. Explore our dedicated technical hubs depending on your immediate engineering requirements:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Spoke 1: Workflow Automation */}
          <Link
            href="/workflow-automation-uae"
            className="group p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-emerald-500/40 hover:bg-white/[0.04] transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                <Workflow className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-medium text-white group-hover:text-emerald-400 transition-colors flex items-center justify-between">
                <span>Workflow Automation UAE</span>
                <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-sm text-white/70 font-light leading-relaxed">
                API integrations, webhook orchestration, backend middleware, and deterministic data synchronization across enterprise software stacks.
              </p>
            </div>
            <span className="mt-4 text-xs font-mono text-emerald-400/90 group-hover:underline">Explore API &amp; Middleware &rarr;</span>
          </Link>

          {/* Spoke: Business Task Automation */}
          <Link
            href="/business-task-automation-dubai"
            className="group p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-emerald-500/40 hover:bg-white/[0.04] transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-medium text-white group-hover:text-emerald-400 transition-colors flex items-center justify-between">
                <span>Business Task Automation</span>
                <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-sm text-white/70 font-light leading-relaxed">
                Eliminate manual spreadsheets, delayed ad lead follow-ups, and repetitive invoice typing with resilient automated pipelines for UAE businesses.
              </p>
            </div>
            <span className="mt-4 text-xs font-mono text-emerald-400/90 group-hover:underline">Explore Task Automation &rarr;</span>
          </Link>

          {/* Spoke 2: AI Agents */}
          <Link
            href="/ai-agents-dubai"
            className="group p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-emerald-500/40 hover:bg-white/[0.04] transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-transform">
                <Bot className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-medium text-white group-hover:text-blue-400 transition-colors flex items-center justify-between">
                <span>AI Agents Dubai</span>
                <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-sm text-white/70 font-light leading-relaxed">
                Autonomous reasoning agents, multi-agent systems, structured tool calling, and state-machine decision workflows under human approval.
              </p>
            </div>
            <span className="mt-4 text-xs font-mono text-blue-400/90 group-hover:underline">Explore Multi-Agent Systems &rarr;</span>
          </Link>

          {/* Spoke 3: AI Consulting */}
          <Link
            href="/ai-consulting-uae"
            className="group p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-emerald-500/40 hover:bg-white/[0.04] transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-105 transition-transform">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-medium text-white group-hover:text-purple-400 transition-colors flex items-center justify-between">
                <span>AI Consulting UAE</span>
                <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-sm text-white/70 font-light leading-relaxed">
                Operational readiness audits, executive technology roadmaps, vendor evaluations, and UAE PDPL-aligned governance frameworks.
              </p>
            </div>
            <span className="mt-4 text-xs font-mono text-purple-400/90 group-hover:underline">Explore Advisory &amp; Audits &rarr;</span>
          </Link>

          {/* Spoke 4: WhatsApp Automation */}
          <Link
            href="/services/whatsapp-automation-gcc"
            className="group p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-emerald-500/40 hover:bg-white/[0.04] transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 group-hover:scale-105 transition-transform">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-medium text-white group-hover:text-green-400 transition-colors flex items-center justify-between">
                <span>WhatsApp Automation GCC</span>
                <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-sm text-white/70 font-light leading-relaxed">
                Official Meta Cloud API integrations, bilingual CRM lead routing, automated document dispatch, and high-velocity customer workflows.
              </p>
            </div>
            <span className="mt-4 text-xs font-mono text-green-400/90 group-hover:underline">Explore WhatsApp Systems &rarr;</span>
          </Link>

          {/* Spoke 5: Real Estate Portals & CRM */}
          <Link
            href="/real-estate/portal-lead-integration-dubai"
            className="group p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-emerald-500/40 hover:bg-white/[0.04] transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-medium text-white group-hover:text-amber-400 transition-colors flex items-center justify-between">
                <span>Portal Lead Integration Dubai</span>
                <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-sm text-white/70 font-light leading-relaxed">
                Bayut, Property Finder, and Dubizzle lead ingestion into CRM deal stages, deduplication, and broker routing in Dubai.
              </p>
            </div>
            <span className="mt-4 text-xs font-mono text-amber-400/90 group-hover:underline">Explore Portal Integration &rarr;</span>
          </Link>

          {/* Spoke 6: Regional & Language Specialization */}
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.01] flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-medium text-white">Regional Industry Hubs</h3>
              <p className="text-sm text-white/70 font-light leading-relaxed">
                Review our sector-specific and emirate-level automation architectures:
              </p>
            </div>
            <div className="space-y-2 pt-2 border-t border-white/5 text-xs font-mono">
              <Link href="/ai-automation-abu-dhabi" className="flex items-center justify-between text-white/80 hover:text-cyan-400 transition-colors py-1">
                <span>Abu Dhabi Commercial &amp; Regulated &rarr;</span>
              </Link>
              <Link href="/hospitality-ai-automation-uae" className="flex items-center justify-between text-white/80 hover:text-amber-400 transition-colors py-1">
                <span>UAE Hospitality &amp; Hotel Automation &rarr;</span>
              </Link>
              <Link href="/arabic-ai-hub" className="flex items-center justify-between text-white/80 hover:text-cyan-400 transition-colors py-1">
                <span>Arabic AI &amp; Multilingual Processing &rarr;</span>
              </Link>
              <Link href="/ai-automation-sharjah" className="flex items-center justify-between text-white/80 hover:text-cyan-400 transition-colors py-1">
                <span>Sharjah Commercial Automation &rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Five Core Automation Pillars (Concrete Examples) ── */}
      <section className="py-16 px-6 max-w-6xl mx-auto border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">Illustrative Architecture Blueprints</span>
          <h2 className="text-2xl md:text-4xl font-serif">Practical Automation Workflows We Engineer</h2>
          <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">
            The following illustrative architecture blueprints reflect typical production-grade pipelines engineered for UAE enterprise operations (not completed client case studies):
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Pillar 1 */}
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-medium text-white">1. Inbound Lead Routing &amp; Qualification</h3>
            <p className="text-sm text-white/70 font-light leading-relaxed">
              Capture incoming inquiries from website forms, WhatsApp, paid ad campaigns, or portal webhooks. Normalize international phone formats (+971 for UAE), verify against existing CRM contacts, qualify prospect criteria (budget, timeline, service requirement), and assign to designated account executives via round-robin or territory rules.
            </p>
            <ul className="space-y-2 text-xs text-white/60 font-mono pt-2 border-t border-white/5">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> E.164 phone normalization &amp; deduplication</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Automated budget &amp; intent qualification</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Rep assignment &amp; mobile alert dispatch</li>
            </ul>
          </div>

          {/* Pillar 2 */}
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-medium text-white">2. Intelligent Document Extraction</h3>
            <p className="text-sm text-white/70 font-light leading-relaxed">
              Extract structured, schema-validated JSON from trade invoices, customs declarations, contracts, trade licenses, and scanned receipts. Vision-capable models and optical character recognition parse key-value pairs and validate totals before syncing directly to accounting databases.
            </p>
            <ul className="space-y-2 text-xs text-white/60 font-mono pt-2 border-t border-white/5">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-blue-400" /> Multi-format supplier invoice extraction</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-blue-400" /> Tenancy contract &amp; trade license parsing</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-blue-400" /> Cross-check with ERP accounting records</li>
            </ul>
          </div>

          {/* Pillar 3 */}
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-medium text-white">3. CRM &amp; ERP Synchronization</h3>
            <p className="text-sm text-white/70 font-light leading-relaxed">
              Connect disparate software islands. Build resilient two-way synchronization layers that update inventory counts, create customer deal cards, generate billing orders, and ensure sales pipelines stay synchronized with back-office financial systems.
            </p>
            <ul className="space-y-2 text-xs text-white/60 font-mono pt-2 border-t border-white/5">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-purple-400" /> Bi-directional deal &amp; customer updates</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-purple-400" /> Asynchronous retry queue architecture</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-purple-400" /> Idempotent order &amp; invoice tracking</li>
            </ul>
            <Link href="/custom-crm-development-dubai" className="inline-flex items-center gap-1.5 text-xs font-mono text-purple-300 hover:text-white pt-1 transition-colors">
              Explore Custom CRM Development Dubai &rarr;
            </Link>
          </div>

          {/* Pillar 4 */}
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-4">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-medium text-white">4. Customer Onboarding &amp; WhatsApp</h3>
            <p className="text-sm text-white/70 font-light leading-relaxed">
              Automate post-sale client onboarding sequences. Dispatch approved WhatsApp utility templates to welcome new clients, collect onboarding documents, confirm appointment dates, and trigger initial orientation tasks across internal teams.
            </p>
            <ul className="space-y-2 text-xs text-white/60 font-mono pt-2 border-t border-white/5">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-green-400" /> Meta WhatsApp Business Platform templates</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-green-400" /> Document collection &amp; intake checklists</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-green-400" /> Automated calendar &amp; meeting reminders</li>
            </ul>
          </div>

          {/* Pillar 5 */}
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-4 md:col-span-2 lg:col-span-2">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-medium text-white">5. Human-in-the-Loop Operational Gates</h3>
            <p className="text-sm text-white/70 font-light leading-relaxed">
              We reject uncontrolled autonomous execution for consequential commercial actions. Systems incorporate supervisory approval checkpoints where automation parses records, extracts insights, and proposes database actions—requiring human sign-off before executing irreversible financial mutations or sensitive client communications.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white/60 font-mono pt-2 border-t border-white/5">
              <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> Interactive Slack / Teams approval cards</div>
              <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> Financial threshold mutation limits</div>
              <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> Discrepancy &amp; confidence score flags</div>
              <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-400" /> Clear rollback &amp; audit event logs</div>
            </div>
          </div>

          <div className="mt-8 text-center border-t border-white/5 pt-6">
            <p className="text-xs text-white/60 font-mono">
              Review detailed enterprise workflow architectures in our technical breakdown:{" "}
              <Link href="/blog/dubai-businesses-ai-automation-workflows-2026" className="text-emerald-400 hover:underline">
                Dubai Business AI Automation Workflows (2026 Guide) &rarr;
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ── 4. The 5-Stage Technical Pipeline ── */}
      <section className="py-16 px-6 max-w-5xl mx-auto border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">Technical Pipeline</span>
          <h2 className="text-2xl md:text-4xl font-serif">How an Automated Workflow Executes</h2>
          <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">
            Every production automation pipeline is engineered across five structured phases:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="p-5 rounded-2xl border border-white/10 bg-black/40 space-y-2">
            <span className="text-xs font-mono text-emerald-400 font-bold block">01 · Trigger</span>
            <h3 className="text-sm font-semibold text-white">Inbound Event</h3>
            <p className="text-xs text-white/65 font-light leading-relaxed">
              Webhook dispatch, portal lead delivery, web form submission, scheduled cron, or new document upload.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-white/10 bg-black/40 space-y-2">
            <span className="text-xs font-mono text-emerald-400 font-bold block">02 · Validation</span>
            <h3 className="text-sm font-semibold text-white">Data Cleansing</h3>
            <p className="text-xs text-white/65 font-light leading-relaxed">
              Schema enforcement, E.164 phone formatting, identity deduplication, and sanitization of input fields.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-white/10 bg-black/40 space-y-2">
            <span className="text-xs font-mono text-emerald-400 font-bold block">03 · Processing</span>
            <h3 className="text-sm font-semibold text-white">Business Logic</h3>
            <p className="text-xs text-white/65 font-light leading-relaxed">
              Conditional routing rules, AI extraction, score calculations, or document OCR validation.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-white/10 bg-black/40 space-y-2">
            <span className="text-xs font-mono text-emerald-400 font-bold block">04 · Destination</span>
            <h3 className="text-sm font-semibold text-white">System Ingestion</h3>
            <p className="text-xs text-white/65 font-light leading-relaxed">
              Writing deal records into your CRM, updating ERP balances, or dispatching customer messages.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-white/10 bg-black/40 space-y-2">
            <span className="text-xs font-mono text-emerald-400 font-bold block">05 · Exceptions</span>
            <h3 className="text-sm font-semibold text-white">Failover &amp; Alerts</h3>
            <p className="text-xs text-white/65 font-light leading-relaxed">
              Retry queue with exponential backoff, dead-letter recording, and human escalation alerts for failed calls.
            </p>
          </div>
        </div>
      </section>

      {/* ── 5. Comparison Matrix: Lightweight vs Engineered ── */}
      <section className="py-16 px-6 max-w-5xl mx-auto border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">Architectural Standards</span>
          <h2 className="text-2xl md:text-4xl font-serif">Lightweight Automations vs. Engineered Systems</h2>
          <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">
            Understanding the architectural differences between basic single-step triggers and production-grade business pipelines:
          </p>
        </div>

        <div className="border border-white/10 rounded-2xl overflow-hidden bg-white/[0.01]">
          <div className="grid grid-cols-1 md:grid-cols-3 border-b border-white/10 bg-white/[0.03] text-xs font-mono uppercase tracking-wider p-4">
            <div className="text-white/60">Evaluation Dimension</div>
            <div className="text-white/60 mt-2 md:mt-0">Lightweight Single-Step Automations</div>
            <div className="text-emerald-400 mt-2 md:mt-0">Engineered Multi-System Automations</div>
          </div>

          <div className="divide-y divide-white/5 text-sm font-light">
            {/* Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-3 p-4 gap-2 md:gap-4 items-center">
              <div className="font-medium text-white/90 text-xs font-mono uppercase">System Architecture</div>
              <div className="text-white/60 text-xs leading-relaxed">Typically linear connectors where unexpected field formats or upstream schema updates can pause execution until manually resolved.</div>
              <div className="text-white/90 text-xs leading-relaxed">Decoupled services with message queueing, schema validation, and structured error handling.</div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-3 p-4 gap-2 md:gap-4 items-center bg-white/[0.01]">
              <div className="font-medium text-white/90 text-xs font-mono uppercase">Failure Handling &amp; Fallbacks</div>
              <div className="text-white/60 text-xs leading-relaxed">Basic error handling typically stops on first unhandled response, often requiring manual troubleshooting when vendor endpoints return unanticipated codes.</div>
              <div className="text-white/90 text-xs leading-relaxed">Configurable retry logic with exponential backoff, dead-letter recording, and error alert routing.</div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-1 md:grid-cols-3 p-4 gap-2 md:gap-4 items-center">
              <div className="font-medium text-white/90 text-xs font-mono uppercase">Data Handling &amp; Privacy</div>
              <div className="text-white/60 text-xs leading-relaxed">Multi-tenant platforms passing unencrypted business records through generic third-party servers.</div>
              <div className="text-white/90 text-xs leading-relaxed">UAE PDPL-aligned data governance, least-privilege API scoping, and client-specified private hosting configurations.</div>
            </div>

            {/* Row 4 */}
            <div className="grid grid-cols-1 md:grid-cols-3 p-4 gap-2 md:gap-4 items-center bg-white/[0.01]">
              <div className="font-medium text-white/90 text-xs font-mono uppercase">Governance &amp; Auditability</div>
              <div className="text-white/60 text-xs leading-relaxed">Limited or absent execution history; difficult to trace field-level mutations back to originating events.</div>
              <div className="text-white/90 text-xs leading-relaxed">Granular execution logs, role-based access control (RBAC), and full payload telemetry for every workflow run.</div>
            </div>

            {/* Row 5 */}
            <div className="grid grid-cols-1 md:grid-cols-3 p-4 gap-2 md:gap-4 items-center">
              <div className="font-medium text-white/90 text-xs font-mono uppercase">Ongoing Maintenance</div>
              <div className="text-white/60 text-xs leading-relaxed">Ad-hoc setups without documentation or support SLAs when APIs or vendor tools change.</div>
              <div className="text-white/90 text-xs leading-relaxed">Documented schemas, versioned endpoint maintenance, regression checks, and direct engineering support.</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Software Ecosystem & API Dependencies ── */}
      <section className="py-16 px-6 max-w-6xl mx-auto border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">Interoperability &amp; Prerequisites</span>
          <h2 className="text-2xl md:text-4xl font-serif">Enterprise Software Ecosystem</h2>
          <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">
            We integrate across your existing commercial software landscape to build seamless operational pipelines.
          </p>
          <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02] text-xs text-white/70 font-light max-w-2xl mx-auto text-left flex items-start gap-3 mt-4">
            <AlertCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              <strong>Integration Prerequisites:</strong> All third-party connections (HubSpot, Salesforce, Zoho, SAP, NetSuite, Microsoft Dynamics, and WhatsApp Cloud API) depend on your organization&apos;s active vendor subscription tier, available REST/GraphQL endpoints, and administrative API credentials.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-center">
          <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02]">
            <span className="text-xs font-mono text-white/80 block mb-1">CRM Platforms</span>
            <span className="text-sm font-medium text-white">HubSpot / Salesforce</span>
          </div>
          <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02]">
            <span className="text-xs font-mono text-white/80 block mb-1">Regional CRM</span>
            <span className="text-sm font-medium text-white">Zoho CRM / One</span>
          </div>
          <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02]">
            <span className="text-xs font-mono text-white/80 block mb-1">ERP Systems</span>
            <span className="text-sm font-medium text-white">SAP / NetSuite</span>
          </div>
          <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02]">
            <span className="text-xs font-mono text-white/80 block mb-1">Enterprise Ops</span>
            <span className="text-sm font-medium text-white">MS Dynamics 365</span>
          </div>
          <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02]">
            <span className="text-xs font-mono text-white/80 block mb-1">Messaging</span>
            <span className="text-sm font-medium text-white">WhatsApp Cloud API</span>
          </div>
          <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02]">
            <span className="text-xs font-mono text-white/80 block mb-1">Data Storage</span>
            <span className="text-sm font-medium text-white">PostgreSQL / BigQuery</span>
          </div>
        </div>
      </section>

      {/* ── 7. Interactive Scoping Estimator ── */}
      <section className="py-16 px-6 max-w-4xl mx-auto border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">Operational Scoping Tool</span>
          <h2 className="text-2xl md:text-4xl font-serif">Workflow Complexity &amp; Architecture Model</h2>
          <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">
            Calibrate your organization&apos;s repetitive task volume to evaluate addressable engineering scope and recommended architecture tier:
          </p>
        </div>

        <div className="p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Slider 1: Departments */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/70">Departments in Scope</span>
                <span className="text-emerald-400 font-semibold">{departments} Departments</span>
              </div>
              <input
                type="range"
                min="1"
                max="6"
                step="1"
                value={departments}
                onChange={(e) => setDepartments(Number(e.target.value))}
                className="w-full accent-emerald-400 bg-white/10 rounded-lg h-2 cursor-pointer"
              />
              <span className="text-[11px] text-white/40 block">E.g., Sales, Operations, Finance, Logistics, HR</span>
            </div>

            {/* Slider 2: Weekly Tasks */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/70">Weekly Repetitive Tasks</span>
                <span className="text-emerald-400 font-semibold">{weeklyTasks} tasks/wk</span>
              </div>
              <input
                type="range"
                min="100"
                max="2500"
                step="50"
                value={weeklyTasks}
                onChange={(e) => setWeeklyTasks(Number(e.target.value))}
                className="w-full accent-emerald-400 bg-white/10 rounded-lg h-2 cursor-pointer"
              />
              <span className="text-[11px] text-white/40 block">Inquiries, document entry, data reconciliations</span>
            </div>

            {/* Slider 3: Minutes Per Task */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/70">Avg. Manual Minutes / Task</span>
                <span className="text-emerald-400 font-semibold">{minsPerTask} mins</span>
              </div>
              <input
                type="range"
                min="5"
                max="45"
                step="5"
                value={minsPerTask}
                onChange={(e) => setMinsPerTask(Number(e.target.value))}
                className="w-full accent-emerald-400 bg-white/10 rounded-lg h-2 cursor-pointer"
              />
              <span className="text-[11px] text-white/40 block">Time spent reviewing, copying, and re-entering data</span>
            </div>

            {/* Slider 4: Automatable Share */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/70">Estimated Automatable Share</span>
                <span className="text-emerald-400 font-semibold">{automatableShare}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="80"
                step="5"
                value={automatableShare}
                onChange={(e) => setAutomatableShare(Number(e.target.value))}
                className="w-full accent-emerald-400 bg-white/10 rounded-lg h-2 cursor-pointer"
              />
              <span className="text-[11px] text-white/40 block">Realistic repetitive task share suitable for automation</span>
            </div>
          </div>

          {/* Results Output */}
          <div className="pt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="p-5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 space-y-1 text-center md:text-left">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400/90">Addressable Operational Capacity</span>
              <div className="text-3xl md:text-4xl font-serif text-white">~{addressableMonthlyHours.toLocaleString()} hrs<span className="text-sm font-sans font-light text-white/60"> / month</span></div>
              <p className="text-xs text-white/60 pt-1">Estimated monthly manual effort candidates for automated processing</p>
            </div>

            <div className="p-5 rounded-xl border border-white/10 bg-white/[0.03] space-y-2 text-left">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-white/60">Recommended Architecture</span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/10 text-emerald-400">{currentScope.complexity}</span>
              </div>
              <h4 className="text-base font-medium text-white">{currentScope.name}</h4>
              <p className="text-xs text-white/70 font-light leading-relaxed">{currentScope.desc}</p>
              <div className="pt-2 flex items-center justify-between text-xs font-mono border-t border-white/5">
                <span className="text-emerald-400 font-semibold">{currentScope.indicativeCost}</span>
                <span className="text-white/50">{currentScope.timeline}</span>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-white/40 italic text-center">
            Note: This scoping model is an illustrative operational guide, not a commercial commitment. Actual engineering requirements depend on API access, document complexity, and security governance requirements.
          </p>
        </div>
      </section>

      {/* ── 8. Operational Reliability & Code Ownership ── */}
      <section className="py-16 px-6 max-w-5xl mx-auto border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">Engineering Rigor</span>
          <h2 className="text-2xl md:text-4xl font-serif">Failure Recovery, Dead-Letter Queues &amp; Human Gates</h2>
          <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">
            Enterprise automation differs from consumer scripts in its resilience against API outages, unexpected schemas, and high-concurrency payloads:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-3">
            <span className="text-xs font-mono uppercase text-emerald-400 font-semibold block">1. Queue Persistence &amp; Retries</span>
            <h3 className="text-base font-serif text-white">Exponential Backoff</h3>
            <p className="text-xs text-white/70 font-light leading-relaxed">
              Inbound webhooks are immediately acknowledged and queued into persistent Redis or cloud message brokers. If a downstream CRM or ERP endpoint experiences downtime or rate-limiting, events are automatically retried up to 5 times with exponential backoff rather than silently dropping.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-3">
            <span className="text-xs font-mono uppercase text-emerald-400 font-semibold block">2. Dead-Letter Alerting</span>
            <h3 className="text-base font-serif text-white">Proactive Alerting</h3>
            <p className="text-xs text-white/70 font-light leading-relaxed">
              When a payload fails repeatedly due to schema changes or invalid tokens, it routes into a dedicated dead-letter queue. Automated webhook alerts trigger notifications in your operations Slack or Microsoft Teams channel with exact error stack traces and replay endpoints.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-3">
            <span className="text-xs font-mono uppercase text-emerald-400 font-semibold block">3. Supervised Human Checkpoints</span>
            <h3 className="text-base font-serif text-white">Threshold-Based Approval</h3>
            <p className="text-xs text-white/70 font-light leading-relaxed">
              Automated execution is bounded by strict operational guardrails. Tasks exceeding critical parameters—such as automated invoice processing with OCR confidence below 90%, payment refunds above set limits, or bulk communications—require explicit staff sign-off before proceeding.
            </p>
          </div>
        </div>

        <div className="mt-6 p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider font-semibold">
            <Lock className="w-4 h-4" /> Client Codebase Ownership
          </div>
          <h4 className="text-base font-serif text-white">Full Repository &amp; Cloud Tenancy Handover</h4>
          <p className="text-xs text-white/70 font-light leading-relaxed">
            All custom integration pipelines, TypeScript schemas, Docker container definitions, and serverless functions belong to your organization. Code is committed directly to your enterprise GitHub or GitLab repository and deployed within your private cloud tenancy (AWS, Azure, or GCP UAE regions) without proprietary vendor lock-in.
          </p>
        </div>
      </section>

      {/* ── 9. Engagement Phases & Cost Factors ── */}
      <section className="py-16 px-6 max-w-5xl mx-auto border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">Delivery Methodology</span>
          <h2 className="text-2xl md:text-4xl font-serif">Indicative 4-to-6 Week Deployment Stages</h2>
          <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">
            We apply a disciplined engineering approach to design, integrate, test, and deploy resilient business automations:
          </p>
          <div className="inline-block px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono mt-2">
            Indicative timeline only. Actual delivery depends on system access, integration complexity, security review and business scope.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-3 relative">
            <span className="text-2xl font-serif text-emerald-400">01</span>
            <h3 className="text-base font-medium text-white">Discovery &amp; Scoping</h3>
            <span className="text-xs font-mono text-white/50 block">Week 1</span>
            <p className="text-xs text-white/70 font-light leading-relaxed">
              Map manual process bottlenecks, examine API documentation and endpoints, define error recovery protocols, and document operational data requirements.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-3 relative">
            <span className="text-2xl font-serif text-emerald-400">02</span>
            <h3 className="text-base font-medium text-white">Schema &amp; Integration</h3>
            <span className="text-xs font-mono text-white/50 block">Weeks 2 – 3</span>
            <p className="text-xs text-white/70 font-light leading-relaxed">
              Develop backend webhook receivers, configure schema validation, connect CRM/ERP endpoints, and implement asynchronous event queues with retry logic.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-3 relative">
            <span className="text-2xl font-serif text-emerald-400">03</span>
            <h3 className="text-base font-medium text-white">Human Gates &amp; Review</h3>
            <span className="text-xs font-mono text-white/50 block">Weeks 4 – 5</span>
            <p className="text-xs text-white/70 font-light leading-relaxed">
              Implement human-in-the-loop exception approval queues in Slack or Teams, execute regression stress tests, and verify data handling boundaries.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-3 relative">
            <span className="text-2xl font-serif text-emerald-400">04</span>
            <h3 className="text-base font-medium text-white">Rollout &amp; Monitoring</h3>
            <span className="text-xs font-mono text-white/50 block">Week 6</span>
            <p className="text-xs text-white/70 font-light leading-relaxed">
              Supervised production cutover, operational dashboard setup, telemetry alerting configuration, and staff training documentation.
            </p>
          </div>
        </div>

        {/* Cost Drivers Card */}
        <div className="mt-8 p-6 md:p-8 rounded-2xl border border-white/10 bg-black/40">
          <h3 className="text-lg font-serif text-white mb-2">Project Scope &amp; Investment Drivers</h3>
          <p className="text-xs text-white/65 font-light leading-relaxed mb-4">
            Instead of perpetual recurring per-seat licensing, Asif Digital builds custom engineering infrastructure owned by your organization. Investment scope is evaluated based on:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-light text-white/75">
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <strong className="text-white block font-medium mb-1">1. System Endpoints</strong>
              Number of connected applications (CRM, ERP, payment gateways, messaging APIs).
            </div>
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <strong className="text-white block font-medium mb-1">2. Schema Complexity</strong>
              Data transformation depth, custom field logic, and bi-directional synchronization needs.
            </div>
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <strong className="text-white block font-medium mb-1">3. Document Models</strong>
              Number of varied document formats (invoices, trade licenses) requiring OCR/vision extraction.
            </div>
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <strong className="text-white block font-medium mb-1">4. Hosting Infrastructure</strong>
              Private cloud deployment (AWS/Azure UAE tenancy) vs. managed container environments.
            </div>
          </div>
        </div>
      </section>

      {/* ── 10. Data Governance & Regional Cloud Deployment ── */}
      <section className="py-16 px-6 max-w-5xl mx-auto border-t border-white/10">
        <div className="p-8 rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent space-y-6 text-left">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-emerald-400" />
            <h2 className="text-xl md:text-2xl font-serif text-white">Data Governance &amp; Regional Cloud Deployment</h2>
          </div>
          <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
            Enterprise automation often handles commercially sensitive data including customer records, financial ledgers, and operational contracts. We engineer our automation pipelines with strict compliance safeguards:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl border border-white/5 bg-black/40 space-y-2">
              <h3 className="text-xs font-mono uppercase text-emerald-400">UAE PDPL Alignment</h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Data pipelines designed following UAE Federal Decree-Law No. 45 of 2021 on Personal Data Protection principles, role-based access, and client-specific data handling policies.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-white/5 bg-black/40 space-y-2">
              <h3 className="text-xs font-mono uppercase text-emerald-400">Regional Cloud Options</h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Deployment options can include UAE-region cloud tenancy, private infrastructure, and role-based access controls depending on client requirements and provider availability.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-white/5 bg-black/40 space-y-2">
              <h3 className="text-xs font-mono uppercase text-emerald-400">No Public Model Training</h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Deployment options can be configured so client data is not used for public model training, subject to the selected AI provider and deployment architecture.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-white/5 bg-black/40 space-y-2">
              <h3 className="text-xs font-mono uppercase text-emerald-400">Least-Privilege API Scopes</h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Granular, read-scoped, or stage-bounded authentication tokens ensuring automation processes never possess unnecessary administrative access.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── AEO Direct Answer Summary ── */}
      <section className="py-10 px-6 max-w-4xl mx-auto border-t border-white/10">
        <div className="p-6 md:p-8 rounded-2xl bg-white/[0.03] border border-emerald-500/20 space-y-4">
          <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400">Quick Answer — AI Automation Agency Dubai</span>
          <h2 className="text-xl md:text-2xl font-serif text-white">What Does an AI Automation Agency in Dubai Actually Build & Cost?</h2>
          <p className="text-sm text-white/80 font-light leading-relaxed">
            An AI automation agency in Dubai engineers connected workflows across WhatsApp, web forms, CRM pipelines, and accounting or ERP systems so leads are qualified and routed in seconds without manual data entry. Custom workflow engineering at Asif Digital starts from AED 2,500, with full deployment typically completed in 2 to 4 weeks.
          </p>
        </div>
      </section>

      {/* ── 11. Frequently Asked Questions ── */}
      <section className="py-16 px-6 max-w-4xl mx-auto border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">Got Questions?</span>
          <h2 className="text-2xl md:text-4xl font-serif">Frequently Asked Questions</h2>
          <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">
            Direct answers on our AI automation agency services, technical integrations, and operational delivery:
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-white/10 rounded-xl bg-white/[0.02] overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] transition"
              >
                <span className="text-sm md:text-base font-medium text-white">{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-emerald-400 shrink-0 transition-transform duration-200 ${openFaq === idx ? "rotate-180" : ""}`} />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-5 text-xs md:text-sm text-white/70 font-light leading-relaxed border-t border-white/5 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── 12. Final CTA Section ── */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center border-t border-white/10">
        <div className="p-8 md:p-12 rounded-3xl border border-emerald-500/20 bg-gradient-to-b from-emerald-500/10 to-transparent space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">Begin Your Automation Discovery</span>
          <h2 className="text-2xl md:text-4xl font-serif text-white">Ready to Eliminate Manual Operational Friction?</h2>
          <p className="text-sm md:text-base text-white/70 font-light max-w-2xl mx-auto leading-relaxed">
            Book an operational workflow audit with our Dubai engineering team. We will review your current systems, map manual bottlenecks, and provide an actionable integration blueprint.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/free-growth-audit"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-black font-medium hover:bg-white/90 transition shadow-lg shadow-white/10 text-sm"
            >
              <span>Request Operational Audit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/971545866094?text=Hello%20Asif%20Digital%20team,%20we%20would%20like%20to%20discuss%20an%20AI%20automation%20project%20for%20our%20operations."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/15 bg-white/[0.04] text-white hover:bg-white/10 transition text-sm font-medium"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>Discuss Scope on WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="text-white/60 hover:text-white px-4 py-3.5 font-mono uppercase tracking-widest text-xs transition-colors"
            >
              Submit Custom RFP &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ── 13. Topic Cluster Navigation Footer ── */}
      <section className="py-12 border-t border-white/5 bg-black/40 text-center">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-[11px] uppercase tracking-widest text-white/40 mb-4 font-mono">
            Enterprise Automation &amp; AI Integration Cluster
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-white/70">
            <Link href="/workflow-automation-uae" className="hover:text-white transition-colors text-emerald-400 font-medium">Workflow Automation UAE</Link>
            <span className="text-white/20">•</span>
            <Link href="/ai-chatbots-dubai" className="hover:text-white transition-colors">WhatsApp Chatbots Dubai</Link>
            <span className="text-white/20">•</span>
            <Link href="/services/whatsapp-automation-gcc" className="hover:text-white transition-colors">WhatsApp Automation GCC</Link>
            <span className="text-white/20">•</span>
            <Link href="/real-estate/portal-lead-integration-dubai" className="hover:text-white transition-colors">Portal Lead Integration Dubai</Link>
            <span className="text-white/20">•</span>
            <Link href="/custom-crm-development-dubai" className="hover:text-white transition-colors">Custom CRM Development Dubai</Link>
            <span className="text-white/20">•</span>
            <Link href="/real-estate-crm-dubai" className="hover:text-white transition-colors">Real Estate CRM Dubai</Link>
            <span className="text-white/20">•</span>
            <Link href="/ai-seo-agency-dubai" className="hover:text-white transition-colors">AI SEO Agency Dubai</Link>
            <span className="text-white/20">•</span>
            <Link href="/free-growth-audit" className="hover:text-white transition-colors">Free Growth Audit</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
