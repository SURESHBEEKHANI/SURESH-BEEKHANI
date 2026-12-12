import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Upload,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  Globe2,
  FileText,
  X,
  MailCheck,
  PhoneCall,
  MapPinned,
} from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/supabaseClient';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// ─────────────────────────────────────────────────────────────────────────────
// BRAND TOKENS
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  black:    '#050505',
  graphite: '#111111',
  card:     '#141414',
  white:    '#FFFFFF',
  lime:     '#B6FF00',
  green:    '#7DCC00',
  la: (o: number) => `rgba(182,255,0,${o})`,
  wa: (o: number) => `rgba(255,255,255,${o})`,
  ga: (o: number) => `rgba(125,204,0,${o})`,
};

// ─────────────────────────────────────────────────────────────────────────────
// OPTIONS & EXISTING CONTACT DATA
// ─────────────────────────────────────────────────────────────────────────────
const TECH_STACK_OPTIONS = [
  { value: 'ai-audit',                   label: 'AI Audit' },
  { value: 'agentic-ai',                 label: 'Agentic AI' },
  { value: 'ai-automation',              label: 'AI Automation' },
  { value: 'ai-development',             label: 'AI Development' },
  { value: 'ai-chatbot-development',     label: 'Conversational AI' },
  { value: 'ai-native-mvp',              label: 'AI-Native MVP Development' },
  { value: 'data-science-intelligence',  label: 'Data Science & Intelligence' },
  { value: 'custom-software-development', label: 'Custom Software' },
  { value: 'cloud-infrastructure',       label: 'Cloud Infrastructure' },
  { value: 'web-development',            label: 'Web & Mobile Development' },
  { value: 'ui-ux-design',               label: 'UI/UX & Product Design' },
  { value: 'software-modernization',     label: 'Software Modernization' },
  { value: 'other',                      label: 'Other Technology Needs' },
];

// Shared input class (dark brand style)
const inputCls =
  'w-full px-4 rounded-lg text-sm font-medium outline-none transition-all duration-200 placeholder-white/30';
const inputStyle = {
  background: C.graphite,
  border: `1px solid ${C.wa(0.1)}`,
  color: C.white,
  height: 46,
};

// ─────────────────────────────────────────────────────────────────────────────
// CONTACT COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
const Contact = () => {
  const prefersReducedMotion = useReducedMotion();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    techStack: '',
    message: '',
    terms: true,
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted,  setIsSubmitted]  = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setSelectedFile(e.target.files[0]);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files?.[0]) setSelectedFile(e.dataTransfer.files[0]);
  };

  const validateForm = () => {
    const errors: string[] = [];
    if (!formData.fullName.trim()) errors.push('Full Name is required');
    if (!formData.email.trim())    errors.push('Email Address is required');
    if (!formData.terms)           errors.push('Please agree to the terms & conditions');
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      errors.push('Please enter a valid email address');
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    if (errors.length > 0) {
      errors.forEach(err => toast.error(err));
      return;
    }
    setIsSubmitting(true);
    try {
      const nameParts      = formData.fullName.trim().split(' ');
      const firstName      = nameParts[0] || '';
      const lastName       = nameParts.slice(1).join(' ') || nameParts[0] || '';
      const techStackLabel =
        TECH_STACK_OPTIONS.find(t => t.value === formData.techStack)?.label ||
        formData.techStack ||
        'General Inquiry';
      let combinedMessage = `[Tech Stack / Service: ${techStackLabel}]\n\n${
        formData.message || 'No additional project details provided.'
      }`;
      if (selectedFile) {
        combinedMessage += `\n\n[Attached File: ${selectedFile.name} (${(selectedFile.size / 1024).toFixed(1)} KB)]`;
      }

      const { error } = await supabase.from('Contact Us').insert([{
        first_name:           firstName,
        last_name:            lastName,
        email:                formData.email,
        phone:                null,
        subject:              techStackLabel,
        message:              combinedMessage,
        help_topic:           formData.techStack || 'general',
        industry:             'other',
        country:              'Not Specified',
        company_organization: formData.company.trim() || 'Not Specified',
        newsletter_signup:    true,
        agree_terms:          formData.terms,
      }]);

      if (error) {
        console.error('Supabase Error:', error);
        throw error;
      }

      toast.success('Inquiry Submitted Successfully!', {
        description: "We'll have the right developer ready within 24 hours.",
        duration: 5000,
        style: { background: C.lime, color: C.black, border: 'none', fontWeight: 600 },
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error(err);
      toast.error('Could not submit right now. Please email info@velnixsolutions.com directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const borderFor = (field: string) =>
    focusedField === field ? C.lime : C.wa(0.1);

  return (
    <div
      className="relative min-h-screen flex flex-col font-display antialiased"
      style={{ background: C.black, color: C.white }}
    >
      <Navbar />

      {/* ── AMBIENT BACKGROUND ── */}
      <div className="pointer-events-none select-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute top-0 left-1/3 w-80 h-80 rounded-full blur-[140px]"
          style={{ background: C.la(0.04) }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full blur-[140px]"
          style={{ background: C.ga(0.03) }}
        />
      </div>

      <main className="flex-grow relative z-10">

        {/* ══════════════════════════════════════════════════════
            1. PREMIUM TOP HERO SECTION
        ══════════════════════════════════════════════════════ */}
        <section
          aria-labelledby="contact-hero-heading"
          className="relative isolate w-full overflow-hidden border-b border-white/10 pt-28 pb-14 sm:pt-36 sm:pb-20"
        >
          {/* Architectural background & radial lighting */}
          <div className="pointer-events-none absolute inset-0 select-none overflow-hidden" aria-hidden="true">
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 56% 78% at 10% 28%, rgba(125,204,0,0.18), transparent 70%), radial-gradient(ellipse 44% 62% at 90% 72%, rgba(182,255,0,0.09), transparent 74%), linear-gradient(135deg, #090b07 0%, #050505 68%)',
              }}
            />
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
                backgroundSize: '72px 72px',
                maskImage: 'linear-gradient(to bottom, black, transparent 92%)',
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#050505] to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start text-left">
              <nav
                aria-label="Breadcrumb"
                className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40"
              >
                <Link to="/" className="transition-colors hover:text-white/75">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page" className="text-white/75">
                  Contact
                </span>
              </nav>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
                className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em]"
                style={{ color: C.lime }}
              >
                <span className="h-px w-8" style={{ background: C.lime }} aria-hidden="true" />
                Get in Touch · 24H Response
              </motion.p>

              <motion.h1
                id="contact-hero-heading"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: prefersReducedMotion ? 0 : 0.08, duration: prefersReducedMotion ? 0 : 0.55 }}
                className="mb-5 max-w-[18ch] text-[clamp(2.4rem,4.8vw,4.25rem)] font-black leading-[1.04] tracking-[-0.048em] text-white"
              >
                Let&apos;s Build Something{' '}
                <span style={{ color: C.lime }}>Intelligent.</span>
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: prefersReducedMotion ? 0 : 0.16, duration: prefersReducedMotion ? 0 : 0.5 }}
                className="max-w-[40rem] text-pretty text-base leading-7 text-white/70 sm:text-lg sm:leading-8"
              >
                Tell us what you&apos;re building or automating. We connect you directly with a senior
                engineer within 24 hours—no sales fluff, just clear technical direction.
              </motion.p>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            2. CONTACT FORM & DIRECT INFO SPLIT SECTION
        ══════════════════════════════════════════════════════ */}
        <section
          id="contact-form"
          aria-label="Contact form and details"
          className="relative z-20 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] lg:gap-16"
          >
            {/* LEFT COLUMN: Clean Form */}
            <div>
              {isSubmitted ? (
                <div
                  className="space-y-5 rounded-2xl border p-10 text-center"
                  style={{ background: C.graphite, borderColor: C.wa(0.1) }}
                >
                  <div
                    className="mx-auto flex h-16 w-16 items-center justify-center rounded-full"
                    style={{ background: C.la(0.12), border: `1px solid ${C.lime}` }}
                  >
                    <CheckCircle2 size={32} color={C.lime} />
                  </div>
                  <h2 className="text-xl font-bold text-white sm:text-2xl">
                    Thank You for Reaching Out!
                  </h2>
                  <p className="mx-auto max-w-md text-sm leading-relaxed" style={{ color: C.wa(0.65) }}>
                    Your project details have been received. One of our lead engineers will evaluate your
                    requirements and contact you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        fullName: '',
                        email: '',
                        company: '',
                        techStack: '',
                        message: '',
                        terms: true,
                      });
                      setSelectedFile(null);
                    }}
                    className="mt-4 rounded-lg px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all hover:scale-[1.02]"
                    style={{ background: C.lime, color: C.black }}
                  >
                    Submit Another Project
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* ROW 1: NAME & EMAIL */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-fullName"
                        className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55"
                      >
                        Name
                      </label>
                      <input
                        id="contact-fullName"
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('fullName')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Your name"
                        required
                        className={inputCls}
                        style={{
                          ...inputStyle,
                          border: `1px solid ${borderFor('fullName')}`,
                          boxShadow: focusedField === 'fullName' ? `0 0 0 3px ${C.la(0.1)}` : 'none',
                        }}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="you@company.com"
                        required
                        className={inputCls}
                        style={{
                          ...inputStyle,
                          border: `1px solid ${borderFor('email')}`,
                          boxShadow: focusedField === 'email' ? `0 0 0 3px ${C.la(0.1)}` : 'none',
                        }}
                      />
                    </div>
                  </div>

                  {/* ROW 2: COMPANY */}
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55"
                    >
                      Company
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('company')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="Company"
                      className={inputCls}
                      style={{
                        ...inputStyle,
                        border: `1px solid ${borderFor('company')}`,
                        boxShadow: focusedField === 'company' ? `0 0 0 3px ${C.la(0.1)}` : 'none',
                      }}
                    />
                  </div>

                  {/* ROW 3: INTEREST */}
                  <div>
                    <label
                      htmlFor="contact-techStack"
                      className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55"
                    >
                      Interest
                    </label>
                    <div className="relative">
                      <select
                        id="contact-techStack"
                        name="techStack"
                        value={formData.techStack}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('techStack')}
                        onBlur={() => setFocusedField(null)}
                        className="w-full cursor-pointer appearance-none rounded-lg px-4 pr-10 text-sm font-medium outline-none transition-all duration-200"
                        style={{
                          ...inputStyle,
                          color: formData.techStack ? C.white : C.wa(0.45),
                          border: `1px solid ${borderFor('techStack')}`,
                          boxShadow: focusedField === 'techStack' ? `0 0 0 3px ${C.la(0.1)}` : 'none',
                        }}
                      >
                        <option value="" style={{ background: '#111', color: 'rgba(255,255,255,0.5)' }}>
                          Select an interest
                        </option>
                        {TECH_STACK_OPTIONS.map(opt => (
                          <option key={opt.value} value={opt.value} style={{ background: '#111', color: '#fff' }}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={15}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                        style={{ color: C.wa(0.45) }}
                      />
                    </div>
                  </div>

                  {/* ROW 4: MESSAGE */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      rows={5}
                      placeholder="Tell us what you're building..."
                      className="w-full resize-y rounded-lg p-4 text-sm font-medium outline-none transition-all duration-200 placeholder-white/30"
                      style={{
                        background: C.graphite,
                        border: `1px solid ${borderFor('message')}`,
                        color: C.white,
                        boxShadow: focusedField === 'message' ? `0 0 0 3px ${C.la(0.1)}` : 'none',
                      }}
                    />
                  </div>

                  {/* ROW 5: OPTIONAL ATTACHMENT */}
                  <div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      className="hidden"
                      accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.zip"
                    />
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      onDragOver={e => e.preventDefault()}
                      onDrop={handleDrop}
                      className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-4 py-3 transition-all duration-200"
                      style={{
                        background: C.graphite,
                        border: `1px dashed ${C.wa(0.16)}`,
                      }}
                      onMouseEnter={e => (e.currentTarget.style.borderColor = C.la(0.45))}
                      onMouseLeave={e => (e.currentTarget.style.borderColor = C.wa(0.16))}
                    >
                      {selectedFile ? (
                        <div className="flex min-w-0 flex-1 items-center gap-2.5 text-xs font-semibold text-white">
                          <FileText size={15} style={{ color: C.lime }} className="shrink-0" />
                          <span className="truncate">{selectedFile.name}</span>
                          <span className="shrink-0 text-white/40">
                            ({(selectedFile.size / 1024).toFixed(1)} KB)
                          </span>
                          <button
                            type="button"
                            aria-label="Remove attachment"
                            onClick={e => {
                              e.stopPropagation();
                              setSelectedFile(null);
                            }}
                            className="ml-auto p-1 text-white/45 transition-colors hover:text-red-400"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2.5 text-xs text-white/55">
                          <Upload size={15} style={{ color: C.lime }} className="shrink-0" />
                          <span>
                            Attach project brief (optional) —{' '}
                            <span className="font-semibold" style={{ color: C.lime }}>
                              Browse file
                            </span>{' '}
                            or drag &amp; drop
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* TERMS CHECKBOX */}
                  <label
                    className="flex cursor-pointer select-none items-center gap-2.5 text-xs font-medium"
                    style={{ color: C.wa(0.6) }}
                  >
                    <input
                      type="checkbox"
                      name="terms"
                      checked={formData.terms}
                      onChange={handleInputChange}
                      required
                      className="h-4 w-4 cursor-pointer accent-[#B6FF00]"
                    />
                    <span>
                      I agree to the{' '}
                      <Link
                        to="/terms-and-conditions"
                        className="font-semibold underline transition-colors"
                        style={{ color: C.lime }}
                      >
                        terms &amp; conditions
                      </Link>
                      .
                    </span>
                  </label>

                  {/* FULL-WIDTH BRAND LIME SUBMIT BUTTON */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-bold transition-all duration-200 hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
                    style={{
                      background: C.lime,
                      color: C.black,
                      boxShadow: `0 6px 24px ${C.la(0.22)}`,
                    }}
                    onMouseEnter={e => {
                      if (!isSubmitting) {
                        e.currentTarget.style.background = C.green;
                      }
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = C.lime;
                    }}
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send message'}</span>
                    <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>

            {/* RIGHT COLUMN: Existing Velnix Contact Info Stack */}
            <aside aria-label="Velnix contact details" className="divide-y divide-white/[0.08] lg:pt-5">
              {/* Phone */}
              <div className="group flex items-start gap-4 pb-7">
                <span
                  className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 group-hover:border-[#B6FF00]/45"
                  style={{
                    background: 'linear-gradient(145deg, rgba(182,255,0,0.16) 0%, rgba(125,204,0,0.04) 100%)',
                    borderColor: C.la(0.24),
                    color: C.lime,
                    boxShadow: `0 6px 20px ${C.la(0.08)}, inset 0 1px 0 ${C.wa(0.08)}`,
                  }}
                >
                  <PhoneCall size={18} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <a
                    href="tel:+923351312852"
                    className="block text-sm font-bold text-white transition-colors hover:text-[#B6FF00]"
                  >
                    +92 335 131 2852
                  </a>
                  <p className="pt-0.5 text-xs text-white/55">
                    Lead engineer response within 24 hours
                  </p>
                </div>
              </div>

              {/* Studio HQ */}
              <div className="group flex items-start gap-4 py-7">
                <span
                  className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 group-hover:border-[#B6FF00]/45"
                  style={{
                    background: 'linear-gradient(145deg, rgba(182,255,0,0.16) 0%, rgba(125,204,0,0.04) 100%)',
                    borderColor: C.la(0.24),
                    color: C.lime,
                    boxShadow: `0 6px 20px ${C.la(0.08)}, inset 0 1px 0 ${C.wa(0.08)}`,
                  }}
                >
                  <MapPinned size={18} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <h2 className="text-sm font-bold text-white">Karachi HQ</h2>
                  <p className="text-xs leading-relaxed text-white/55">
                    M.A. Jinnah Road, Near Taj Medical Complex, Street 13, Karachi, Sindh, Pakistan
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="group flex items-start gap-4 py-7">
                <span
                  className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 group-hover:border-[#B6FF00]/45"
                  style={{
                    background: 'linear-gradient(145deg, rgba(182,255,0,0.16) 0%, rgba(125,204,0,0.04) 100%)',
                    borderColor: C.la(0.24),
                    color: C.lime,
                    boxShadow: `0 6px 20px ${C.la(0.08)}, inset 0 1px 0 ${C.wa(0.08)}`,
                  }}
                >
                  <MailCheck size={18} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <a
                    href="mailto:info@velnixsolutions.com"
                    className="block text-sm font-bold text-white transition-colors hover:text-[#B6FF00]"
                  >
                    info@velnixsolutions.com
                  </a>
                  <p className="text-xs text-white/55">
                    We reply within 24 hours
                  </p>
                </div>
              </div>

              {/* Global Reach */}
              <div className="group flex items-start gap-4 pt-7">
                <span
                  className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 group-hover:border-[#B6FF00]/45"
                  style={{
                    background: 'linear-gradient(145deg, rgba(182,255,0,0.16) 0%, rgba(125,204,0,0.04) 100%)',
                    borderColor: C.la(0.24),
                    color: C.lime,
                    boxShadow: `0 6px 20px ${C.la(0.08)}, inset 0 1px 0 ${C.wa(0.08)}`,
                  }}
                >
                  <Globe2 size={18} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <h2 className="text-sm font-bold text-white">Global Reach</h2>
                  <p className="text-xs leading-relaxed text-white/55">
                    Pakistan · UAE · United Kingdom · United States
                  </p>
                </div>
              </div>
            </aside>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
