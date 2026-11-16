"use client";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState, useRef } from "react";
import { Mail, Shield, Phone, Send, CheckCircle2, Loader2, Bot, ArrowRight } from "lucide-react";
import { trackEvent } from "../utils/analytics";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
    website_hp: "" // Invisible honeypot field
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const formStartedRef = useRef(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    
    // Honeypot spam defense: silently discard automated bot submissions
    if (formData.website_hp && formData.website_hp.trim().length > 0) {
      console.warn("Spam bot submission blocked by honeypot.");
      setIsSuccess(true);
      setFormData({ name: "", email: "", service: "", message: "", website_hp: "" });
      formStartedRef.current = false;
      setTimeout(() => setIsSuccess(false), 5000);
      return;
    }

    setIsLoading(true);
    setErrorMessage("");
    
    try {
      const accessKey = (process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "").trim();
      if (!accessKey) {
        throw new Error("Form delivery is currently unavailable. Please reach us via WhatsApp (+971 54 586 6094).");
      }

      const submissionData = new FormData();
      submissionData.append("access_key", accessKey);
      submissionData.append("name", formData.name);
      submissionData.append("email", formData.email);
      submissionData.append("service", formData.service);
      submissionData.append("message", formData.message);
      submissionData.append("subject", `Sovereign Inquiry: ${formData.service} from ${formData.name}`);
      submissionData.append("from_name", "Asif Digital Sovereign Intake");
      submissionData.append("botcheck", ""); // Web3Forms native botcheck validation

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: submissionData
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) throw new Error(result?.message || "Submission failed");

      const normalizedEmail = formData.email.trim().toLowerCase();
      const normalizedNameDigits = (formData.name || "").replace(/\D/g, "");
      const normalizedMessageDigits = (formData.message || "").replace(/\D/g, "");
      const isInternalTest = normalizedEmail.endsWith("@asifdigital.agency") ||
        (normalizedNameDigits.length >= 9 && normalizedNameDigits.endsWith("545866765")) ||
        (normalizedMessageDigits.length >= 9 && normalizedMessageDigits.endsWith("545866765"));

      // Provider explicit acceptance event
      trackEvent("lead_api_accepted", {
        form_name: "Contact Audit Intake Form",
        service_name: formData.service || "Strategic Audit",
        lead_type: "contact_form",
        is_internal_test: isInternalTest
      });

      // Track conversion strictly for genuine visitors; suppress completely for internal tests
      if (!isInternalTest) {
        trackEvent("generate_lead", {
          form_name: "Contact Audit Intake Form",
          service_name: formData.service || "Strategic Audit",
          lead_type: "contact_form"
        });
      }

      setIsSuccess(true);
      setFormData({ name: "", email: "", service: "", message: "", website_hp: "" });
      formStartedRef.current = false;
      setTimeout(() => setIsSuccess(false), 6000);
    } catch (error: any) {
      console.error("Form Error:", error);
      setErrorMessage(error?.message || "Submission could not be completed. Please try again or message our team directly on WhatsApp (+971 54 586 6094).");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));

    if (!formStartedRef.current && value.trim().length > 0) {
      formStartedRef.current = true;
      trackEvent("form_start", {
        form_name: "Contact Audit Intake Form",
        service_name: "Strategic Audit"
      });
    }
  };

  return (
    <div className="px-6 md:px-12 py-20 max-w-7xl mx-auto">
      <div className="pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <span className="micro-label block mb-4">Direct Connection</span>
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[7vw] font-serif leading-none tracking-tight mb-8">Direct Agency Access.</h1>
              <p className="text-xl text-white/60 font-light leading-relaxed">
                Direct access to our digital engineers and AI strategists. Let&apos;s discuss your custom requirements across Dubai, Sharjah and the GCC.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-500">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-2">Direct Phone / WhatsApp</h3>
                    <a 
                      href="https://wa.me/971545866094" 
                      className="text-2xl font-serif text-white/80 hover:text-white transition-colors"
                    >
                      +971 54 586 6094
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-500">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-2">Secure Email</h3>
                    <a href="mailto:hello@asifdigital.agency" className="text-2xl font-serif text-white/80 hover:text-white transition-colors">hello@asifdigital.agency</a>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-500">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-2">Registered Agency Office</h3>
                    <p className="text-base font-serif text-white/80">Muwaileh Commercial, Sharjah, UAE</p>
                    <p className="text-xs text-white/50 mt-1 font-mono">Serving clients across Dubai, Abu Dhabi &amp; Sharjah</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-500">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-2">Working Hours</h3>
                    <p className="text-base font-serif text-white/80">Monday – Saturday: 9:00 AM – 7:00 PM GST</p>
                    <p className="text-xs text-white/50 mt-1 font-mono">Inquiries reviewed during business hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Khalid Pivot */}
            <div className="p-10 rounded-[3rem] border border-[#0066FF]/20 bg-[#0066FF]/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Bot className="w-20 h-20" />
              </div>
              <h3 className="text-2xl font-serif mb-4">Prefer an Instant Audit?</h3>
              <p className="text-white/60 font-light mb-8 text-sm leading-relaxed">
                Khalid, our Strategic Intake Agent, can perform a preliminary resilience audit on your operations in under 5 minutes.
              </p>
              <button 
                onClick={() => {
                  trackEvent("consultation_click", {
                    cta_text: "Launch Khalid Agent",
                    cta_location: "Contact Page Khalid Box",
                    service_name: "Strategic Audit"
                  });
                  window.dispatchEvent(new CustomEvent('open-chatbot'));
                }}
                className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#0066FF] hover:text-white transition-colors"
              >
                Launch Khalid Agent <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-10 border-t border-white/5 flex items-center gap-4">
              <Shield className="w-10 h-10 text-[#0066FF]" />
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">Secure Contact Intake</div>
                <div className="text-sm font-light text-white/60">We discuss your data-handling requirements before deciding which tools, hosting locations and integrations are suitable.</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-10 md:p-12 rounded-[3rem] border border-white/5 relative bg-white/[0.01]"
          >
            <AnimatePresence>
              {isSuccess && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#050505]/98 rounded-[3rem] p-8 text-center"
                >
                  <CheckCircle2 className="w-16 h-16 text-[#0066FF] mb-6" />
                  <h3 className="text-3xl font-serif mb-4">Inquiry Received</h3>
                  <p className="text-white/80 font-normal text-sm max-w-md leading-relaxed">Thank you. Our team will review your inquiry details during UAE business hours and connect with you via email or WhatsApp to discuss your project.</p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="mt-8 text-xs font-bold uppercase tracking-widest text-[#0066FF] hover:text-white"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Invisible Honeypot Spam Shield (Inaccessible to human visitors) */}
              <div className="hidden" aria-hidden="true" style={{ display: 'none', position: 'absolute', left: '-9999px', opacity: 0 }}>
                <label htmlFor="website_hp">Leave this operational field blank</label>
                <input
                  type="text"
                  id="website_hp"
                  name="website_hp"
                  value={formData.website_hp}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-[9px] font-bold text-white/40 uppercase tracking-[0.3em]">Full Identity</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-white/10 px-0 py-4 text-white focus:outline-none focus:border-[#0066FF] transition-colors font-light text-lg"
                      placeholder="e.g. Sultan Al-Maktoum"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-[9px] font-bold text-white/40 uppercase tracking-[0.3em]">Corporate Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-white/10 px-0 py-4 text-white focus:outline-none focus:border-[#0066FF] transition-colors font-light text-lg"
                      placeholder="corporate@firm.ae"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="service" className="text-[9px] font-bold text-white/40 uppercase tracking-[0.3em]">Intelligence Pillar & Scope</label>
                  <select
                    id="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-[#050505] border-b border-white/10 px-0 py-4 text-white/80 focus:outline-none focus:border-[#0066FF] transition-colors font-light text-lg"
                  >
                    <option value="" className="bg-[#050505]">Select Inquiry Scope...</option>
                    <optgroup label="— Custom Software & AI Applications" className="bg-[#050505]">
                      <option value="custom-ai-apps" className="bg-[#050505]">Custom AI Web Apps & SaaS Platforms</option>
                      <option value="mobile-apps" className="bg-[#050505]">Cross-Platform Mobile Apps (iOS & Android)</option>
                      <option value="internal-portals" className="bg-[#050505]">Internal Operations & ERP Portals</option>
                      <option value="ai-micro-tools" className="bg-[#050505]">AI Micro-Tools & Workflow Engines</option>
                    </optgroup>
                    <optgroup label="— Autonomous AI Systems & Agents" className="bg-[#050505]">
                      <option value="sovereign-sales" className="bg-[#050505]">Sovereign Sales Agent (B2B Lead Swarm)</option>
                      <option value="ai-automation" className="bg-[#050505]">AI Automation & Workflow Orchestration</option>
                      <option value="chatbots-whatsapp" className="bg-[#050505]">AI Chatbots & WhatsApp CRM Integration</option>
                      <option value="real-estate-ai" className="bg-[#050505]">Real Estate AI & Portal Lead Systems</option>
                      <option value="agentic-finance" className="bg-[#050505]">Agentic Finance & Compliance</option>
                      <option value="arabic-nlp" className="bg-[#050505]">Arabic/Khaleeji NLP Hub</option>
                    </optgroup>
                    <optgroup label="— Digital Infrastructure & Growth" className="bg-[#050505]">
                      <option value="web-architecture" className="bg-[#050505]">Enterprise Web Design & Next.js Development</option>
                      <option value="aeo-seo" className="bg-[#050505]">AEO & Search Engine Dominance (Google + AI)</option>
                      <option value="strategic-audit" className="bg-[#050505]">Strategic Architecture & Resilience Audit</option>
                    </optgroup>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-[9px] font-bold text-white/40 uppercase tracking-[0.3em]">Briefing Details</label>
                  <textarea 
                    id="message" 
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/10 px-0 py-4 text-white focus:outline-none focus:border-[#0066FF] transition-colors resize-none font-light text-lg"
                    placeholder="Describe your current operational bottlenecks..."
                  ></textarea>
                </div>
              </div>
              
              {errorMessage && (
                <div className="p-4 rounded-2xl border border-red-500/30 bg-red-500/10 text-red-300 text-xs leading-relaxed">
                  {errorMessage}
                </div>
              )}

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-white text-black font-bold uppercase tracking-widest py-5 rounded-full flex items-center justify-center gap-3 hover:bg-white/90 transition-all text-xs disabled:opacity-50 shadow-2xl cursor-pointer"
              >
                {isLoading ? (
                  <>
                    Submitting Inquiry... <Loader2 className="w-4 h-4 animate-spin" />
                  </>
                ) : (
                  <>
                    Submit Inquiry <Send className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* Clear Follow-Up Expectations */}
              <div className="pt-6 border-t border-white/5 space-y-2.5 text-xs text-white/60">
                <div className="font-semibold text-white/80 uppercase font-mono tracking-wider text-[10px]">What to Expect:</div>
                <div className="flex items-start gap-2.5">
                  <span className="text-emerald-400 font-bold font-mono">1.</span>
                  <span>We review your requirements and existing online presence.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-emerald-400 font-bold font-mono">2.</span>
                  <span>Our team connects via email or WhatsApp during UAE business hours (Mon–Sat, 9AM–7PM GST).</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-emerald-400 font-bold font-mono">3.</span>
                  <span>If there is a mutual fit, we provide a clear, fixed scope and timeline before any commitment.</span>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
