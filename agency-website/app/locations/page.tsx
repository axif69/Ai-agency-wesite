import { Metadata } from 'next';
import Link from 'next/link';
import { uaeLocations } from '../../data/locations';
import { MapPin, ArrowRight, Monitor, MessageSquare, Search } from 'lucide-react';

export const metadata: Metadata = {
  title: "UAE Service Coverage & Locations | Asif Digital",
  description: "Explore Asif Digital's UAE service coverage across Dubai, Sharjah, Abu Dhabi and the Northern Emirates. Discover our location-specific digital service pages.",
  alternates: {
    canonical: "https://www.asifdigital.agency/locations",
  },
  openGraph: {
    title: "UAE Service Coverage & Locations | Asif Digital",
    description: "Explore Asif Digital's UAE service coverage across Dubai, Sharjah, Abu Dhabi and the Northern Emirates. Discover our location-specific digital service pages.",
    url: "https://www.asifdigital.agency/locations",
    siteName: "Asif Digital",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "https://www.asifdigital.agency/images/showcase/lead-generation-website-mockup.png",
        width: 1800,
        height: 1200,
        alt: "Asif Digital UAE Service Coverage & Locations Directory",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UAE Service Coverage & Locations | Asif Digital",
    description: "Explore Asif Digital's UAE service coverage across Dubai, Sharjah, Abu Dhabi and the Northern Emirates.",
    images: ["https://www.asifdigital.agency/images/showcase/lead-generation-website-mockup.png"],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.asifdigital.agency",
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "UAE Locations",
      "item": "https://www.asifdigital.agency/locations",
    },
  ],
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "UAE Service Coverage & Locations Directory",
  "description": "Directory of Asif Digital's regional service coverage across all 7 Emirates in the UAE.",
  "url": "https://www.asifdigital.agency/locations",
  "mainEntity": {
    "@type": "ItemList",
    "numberOfItems": uaeLocations.length,
    "itemListElement": uaeLocations.map((loc, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": loc.name,
      "url": `https://www.asifdigital.agency/location/${loc.slug}`,
    })),
  },
};

export default function LocationsPage() {
  const dubaiLocations = uaeLocations.filter((l) => l.emirate === 'Dubai');
  const sharjahLocations = uaeLocations.filter((l) => l.emirate === 'Sharjah');
  const abuDhabiLocations = uaeLocations.filter((l) => l.emirate === 'Abu Dhabi');
  const northernEmiratesLocations = uaeLocations.filter(
    (l) => !['Dubai', 'Sharjah', 'Abu Dhabi'].includes(l.emirate)
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <div className="relative bg-[#050505] text-white min-h-screen pt-28 pb-20 overflow-hidden font-sans">
        {/* Background Subtle Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.08),transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          
          {/* ── Breadcrumb Navigation ── */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs font-mono text-white/60">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li className="text-white/30">/</li>
              <li className="text-emerald-400 font-semibold" aria-current="page">
                UAE Locations
              </li>
            </ol>
          </nav>

          {/* ── Hero Section ── */}
          <div className="py-6 md:py-12 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] mb-6">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[11px] font-mono tracking-widest uppercase text-white/80 font-semibold">
                UAE Regional Directory &bull; 50 Service Areas
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold leading-[1.08] tracking-tight mb-6">
              Digital Services Across <span className="italic text-white/70">the UAE.</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/75 font-light leading-relaxed mb-6 max-w-3xl">
              Asif Digital engineers conversion-focused Next.js websites, official WhatsApp Business API automation, and local search visibility systems for businesses operating across the United Arab Emirates. From our digital studio in Muwaileh Commercial, Sharjah, we work directly with corporate teams, commercial brokerages, and service providers throughout the country.
            </p>

            <p className="text-sm sm:text-base text-white/60 font-light leading-relaxed mb-10 max-w-3xl">
              Explore our location-specific landing pages below to review tailored digital delivery parameters, localized market considerations, and enquiry workflows for each district.
            </p>
          </div>

          {/* ── Section 1: Dubai (25 Locations) ── */}
          <section className="py-12 border-t border-white/10" aria-labelledby="dubai-heading">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[11px] font-mono tracking-widest uppercase text-emerald-400 font-semibold block mb-2">
                  Emirate of Dubai &bull; 25 Districts
                </span>
                <h2 id="dubai-heading" className="text-2xl sm:text-3xl font-serif tracking-tight text-white">
                  Dubai Commercial &amp; Financial Hubs
                </h2>
              </div>
              <p className="text-xs text-white/50 max-w-md">
                Service coverage across Dubai&apos;s primary free zones, financial centers, commercial districts, and business communities.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {dubaiLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/location/${loc.slug}`}
                  className="group p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-emerald-500/40 transition-all flex flex-col justify-between"
                  aria-label={`View digital services in ${loc.name}, Dubai`}
                >
                  <div className="mb-4">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1.5 flex items-center justify-between">
                      <span>Dubai</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/40 group-hover:bg-emerald-400 transition-colors" />
                    </div>
                    <h3 className="text-base font-serif font-semibold text-white group-hover:text-emerald-300 transition-colors">
                      {loc.name}
                    </h3>
                  </div>
                  <div className="text-xs font-mono text-emerald-400/80 group-hover:text-emerald-300 flex items-center gap-1.5 pt-2 border-t border-white/5 transition-colors">
                    <span>Explore Services</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* ── Section 2: Sharjah (11 Locations) ── */}
          <section className="py-12 border-t border-white/10" aria-labelledby="sharjah-heading">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[11px] font-mono tracking-widest uppercase text-emerald-400 font-semibold block mb-2">
                  Emirate of Sharjah &bull; 11 Districts
                </span>
                <h2 id="sharjah-heading" className="text-2xl sm:text-3xl font-serif tracking-tight text-white">
                  Sharjah Commercial &amp; Academic Districts
                </h2>
              </div>
              <p className="text-xs text-white/50 max-w-md">
                Direct regional support anchored by our physical presence in Muwaileh Commercial, extending to academic, industrial, and waterfront trade hubs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {sharjahLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/location/${loc.slug}`}
                  className="group p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-emerald-500/40 transition-all flex flex-col justify-between"
                  aria-label={`View digital services in ${loc.name}, Sharjah`}
                >
                  <div className="mb-4">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1.5 flex items-center justify-between">
                      <span>Sharjah</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/40 group-hover:bg-emerald-400 transition-colors" />
                    </div>
                    <h3 className="text-base font-serif font-semibold text-white group-hover:text-emerald-300 transition-colors">
                      {loc.name}
                    </h3>
                  </div>
                  <div className="text-xs font-mono text-emerald-400/80 group-hover:text-emerald-300 flex items-center gap-1.5 pt-2 border-t border-white/5 transition-colors">
                    <span>Explore Services</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* ── Section 3: Abu Dhabi (9 Locations) ── */}
          <section className="py-12 border-t border-white/10" aria-labelledby="abudhabi-heading">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[11px] font-mono tracking-widest uppercase text-emerald-400 font-semibold block mb-2">
                  Emirate of Abu Dhabi &bull; 9 Districts
                </span>
                <h2 id="abudhabi-heading" className="text-2xl sm:text-3xl font-serif tracking-tight text-white">
                  Abu Dhabi Capital &amp; Free Trade Districts
                </h2>
              </div>
              <p className="text-xs text-white/50 max-w-md">
                Enterprise digital systems delivered across Abu Dhabi&apos;s financial zones, commercial islands, and industrial complexes.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {abuDhabiLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/location/${loc.slug}`}
                  className="group p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-emerald-500/40 transition-all flex flex-col justify-between"
                  aria-label={`View digital services in ${loc.name}, Abu Dhabi`}
                >
                  <div className="mb-4">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1.5 flex items-center justify-between">
                      <span>Abu Dhabi</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/40 group-hover:bg-emerald-400 transition-colors" />
                    </div>
                    <h3 className="text-base font-serif font-semibold text-white group-hover:text-emerald-300 transition-colors">
                      {loc.name}
                    </h3>
                  </div>
                  <div className="text-xs font-mono text-emerald-400/80 group-hover:text-emerald-300 flex items-center gap-1.5 pt-2 border-t border-white/5 transition-colors">
                    <span>Explore Services</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* ── Section 4: Northern Emirates (5 Locations) ── */}
          <section className="py-12 border-t border-white/10" aria-labelledby="northern-heading">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[11px] font-mono tracking-widest uppercase text-emerald-400 font-semibold block mb-2">
                  Northern Emirates &bull; 5 Economic Zones
                </span>
                <h2 id="northern-heading" className="text-2xl sm:text-3xl font-serif tracking-tight text-white">
                  Northern Emirates Economic &amp; Free Trade Zones
                </h2>
              </div>
              <p className="text-xs text-white/50 max-w-md">
                Covering trade and commercial centers across Ajman, Ras Al Khaimah, Fujairah, and Umm Al Quwain.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {northernEmiratesLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/location/${loc.slug}`}
                  className="group p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-emerald-500/40 transition-all flex flex-col justify-between"
                  aria-label={`View digital services in ${loc.name}, ${loc.emirate}`}
                >
                  <div className="mb-4">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1.5 flex items-center justify-between">
                      <span>{loc.emirate}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/40 group-hover:bg-emerald-400 transition-colors" />
                    </div>
                    <h3 className="text-base font-serif font-semibold text-white group-hover:text-emerald-300 transition-colors">
                      {loc.name}
                    </h3>
                  </div>
                  <div className="text-xs font-mono text-emerald-400/80 group-hover:text-emerald-300 flex items-center gap-1.5 pt-2 border-t border-white/5 transition-colors">
                    <span>Explore Services</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* ── Capabilities Overview ── */}
          <section className="py-16 border-t border-white/10">
            <div className="max-w-3xl mb-12">
              <span className="text-[11px] font-mono tracking-widest uppercase text-emerald-400 font-semibold block mb-2">
                TECHNICAL CAPABILITIES
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif tracking-tight mb-4">
                Engineered for <span className="italic text-white/70">UAE Business Requirements.</span>
              </h2>
              <p className="text-white/70 font-light text-base leading-relaxed">
                Every location landing page reflects our core digital solutions, deployed directly with transparent parameters.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 w-fit mb-4">
                  <Monitor className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-lg font-serif font-semibold text-white mb-2">High-Speed Next.js Websites</h3>
                <p className="text-xs text-white/65 font-light leading-relaxed mb-4">
                  Bespoke, static-rendered web applications engineered for minimal latency, responsive performance, and high-conversion client acquisition across all UAE devices.
                </p>
                <Link
                  href="/services/web-development-dubai-uae"
                  className="text-xs font-mono text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1"
                >
                  <span>Learn about Web Development</span> &rarr;
                </Link>
              </div>

              <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 w-fit mb-4">
                  <MessageSquare className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-serif font-semibold text-white mb-2">WhatsApp Business API Automation</h3>
                <p className="text-xs text-white/65 font-light leading-relaxed mb-4">
                  Direct Meta Cloud API integrations enabling automated bilingual enquiry qualification, CRM synchronization, and rapid response workflows for local customers.
                </p>
                <Link
                  href="/services/whatsapp-automation-gcc"
                  className="text-xs font-mono text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1"
                >
                  <span>Explore WhatsApp Automation</span> &rarr;
                </Link>
              </div>

              <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 w-fit mb-4">
                  <Search className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-lg font-serif font-semibold text-white mb-2">Local Technical SEO</h3>
                <p className="text-xs text-white/65 font-light leading-relaxed mb-4">
                  Structured data architecture, Core Web Vitals optimization, and clean indexation hygiene to ensure authentic search visibility across Google and AI answer engines.
                </p>
                <Link
                  href="/services/seo-agency-dubai-sharjah-uae"
                  className="text-xs font-mono text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1"
                >
                  <span>Review Local SEO Services</span> &rarr;
                </Link>
              </div>
            </div>
          </section>

          {/* ── Call to Action ── */}
          <div className="mt-8 text-center bg-gradient-to-b from-[#0d0d0d] to-[#050505] border border-white/10 p-12 md:p-16 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
            <div className="max-w-2xl mx-auto relative z-10">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight mb-4">
                Discuss Your Digital Infrastructure in <span className="italic text-white/70">the UAE.</span>
              </h2>
              <p className="text-white/60 mb-8 font-light text-base leading-relaxed">
                Connect directly with our engineering studio in Muwaileh Commercial, Sharjah. We provide clear technical roadmaps, transparent pricing proposals, and direct delivery.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/free-growth-audit"
                  className="w-full sm:w-auto bg-white text-black px-8 py-4 rounded-full font-bold uppercase tracking-wider text-xs hover:bg-neutral-100 transition-all shadow-[0_0_30px_rgba(255,255,255,0.15)] flex items-center justify-center gap-2 min-h-[48px]"
                >
                  <span>Request a Free Diagnostic Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto border border-white/20 hover:border-white/40 bg-white/[0.02] text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider text-xs hover:bg-white/[0.06] transition-all flex items-center justify-center gap-2 min-h-[48px]"
                >
                  <span>Contact Our Team</span>
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
