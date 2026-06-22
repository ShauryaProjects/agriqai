import SEO from "@/components/seo/SEO"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  ArrowRight, 
  Check, 
  Mail, 
  Building2, 
  User, 
  MessageSquare, 
  Sparkles,
  Globe,
  Phone,
  MapPin,
  ChevronDown,
  ArrowUpRight,
  Shield,
  HelpCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface FAQItem {
  question: string
  answer: string
}

const FAQS: FAQItem[] = [
  {
    question: "What is the typical deployment time for the IPhy handheld scanner?",
    answer: "Device onboarding takes less than 24 hours. Scanners are shipped pre-calibrated and sync automatically via BLE or Wi-Fi to your local ledger."
  },
  {
    question: "Does AgriQ support offline operations in rural areas?",
    answer: "Yes, our mobile apps run on local-first SQLite databases, allowing field agents to register farmers and log scans offline. Data syncs when cell service returns."
  },
  {
    question: "Can AgriQ integrate with our existing ERP systems?",
    answer: "Absolutely. We provide REST APIs and webhooks to synchronize scan metrics, lot weights, and payouts directly into ERP systems like SAP, Oracle, and Microsoft Dynamics."
  },
  {
    question: "How do automated payouts work?",
    answer: "Once grain weights and moisture ratings are verified at the weighbridge, AgriQ Procure calculates rates against a dynamic price sheet and triggers direct mobile money payouts instantly."
  }
]

interface ContactOption {
  id: string
  label: string
  desc: string
  icon: React.ComponentType<{ className?: string }>
}

const CONTACT_OPTIONS: ContactOption[] = [
  {
    id: "Book Demo",
    label: "Book a Demo",
    desc: "Speed up sourcing settlements and see our AI engines in action.",
    icon: Sparkles
  },
  {
    id: "Sales Inquiry",
    label: "Sales Inquiry",
    desc: "Inquire about enterprise licensing, direct APIs, and custom models.",
    icon: ArrowRight
  },
  {
    id: "Partnership Inquiry",
    label: "Partnership Inquiry",
    desc: "Collaborate with us as an FPO, cooperative, or hardware developer.",
    icon: Globe
  },
  {
    id: "Support",
    label: "Support",
    desc: "Get technical assistance, firmware manuals, or device calibrations.",
    icon: Shield
  }
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    interest: "Book Demo",
    message: ""
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isHoveredSubmit, setIsHoveredSubmit] = useState(false)
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null)

  // Sync selected option card with form select value
  const handleSelectOption = (optionId: string) => {
    setFormData((prev) => ({ ...prev, interest: optionId }))
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return
    setIsSubmitted(true)
  }

  // Auto-scroll to form when clicking CTA
  const scrollToForm = () => {
    const element = document.getElementById("contact-form-section")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="flex flex-col w-full">
      <SEO 
        title="Contact Our Sourcing Engineering Team" 
        description="Talk with our team about grain procurement automation, quality check diagnostics, batch traceability, and silo mold risk warning index setups." 
        canonicalUrl="/contact"
      />
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[40vh] flex flex-col justify-center items-center pt-28 pb-16 md:pt-36 md:pb-28 overflow-hidden border-b border-neutral-900/60">
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-[-10%] left-[50%] -translate-x-[50%] w-[600px] h-[300px] rounded-full bg-emerald-500/[0.02] blur-[95px] pointer-events-none" />

        <div className="relative z-10 text-center max-w-4xl space-y-6 px-6">
          <motion.div 
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 backdrop-blur-sm text-xs font-semibold tracking-wider text-emerald-400 select-none"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
            <span className="flex items-center gap-1 font-mono uppercase">
              Get in Touch <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            </span>
          </motion.div>

          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1] max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Let's Build Smarter Agricultural Supply Chains
          </motion.h1>

          <motion.p 
            className="text-neutral-400 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Talk with our team about procurement, quality intelligence, traceability, and risk prediction.
          </motion.p>
        </div>
      </section>

      {/* 2. CONTACT OPTIONS */}
      <section className="relative w-full max-w-5xl mx-auto py-16 md:py-28 flex flex-col items-center space-y-12">
        <div className="text-center max-w-3xl space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Inquiry Types
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight">
            How can we help you?
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm max-w-lg mx-auto">
            Select one of the options below to pre-configure your inquiry focus area in the contact form.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full text-left">
          {CONTACT_OPTIONS.map((option) => {
            const IconComponent = option.icon
            const isSelected = formData.interest === option.id
            return (
              <button
                type="button"
                key={option.id}
                onClick={() => handleSelectOption(option.id)}
                aria-label={`Select ${option.label}`}
                aria-selected={isSelected}
                role="tab"
                className={`group relative overflow-hidden rounded-2xl border p-6 flex flex-col justify-between text-left min-h-[190px] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 focus-visible:border-emerald-500 ${
                  isSelected 
                    ? "bg-emerald-500/[0.05] border-emerald-500/40 shadow-md" 
                    : "bg-neutral-950/35 border-neutral-900 hover:border-neutral-805 hover:bg-neutral-900/10"
                }`}
              >
                {/* Visual marker */}
                {isSelected && (
                  <motion.div 
                    layoutId="selectedIndicator"
                    className="absolute top-4 right-4 w-4 h-4 rounded-full bg-emerald-500/10 border border-emerald-500/35 flex items-center justify-center text-emerald-450"
                  >
                    <Check className="w-2.5 h-2.5" />
                  </motion.div>
                )}

                <div className="space-y-4 w-full">
                  <div className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-all duration-300 ${
                    isSelected 
                      ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-400" 
                      : "border-neutral-900 bg-neutral-900/40 text-neutral-455 group-hover:text-white group-hover:border-neutral-805"
                  }`}>
                    <IconComponent className="w-4.5 h-4.5" />
                  </div>
                  <div className="space-y-1.5 w-full">
                    <h3 className="text-sm font-bold text-white group-hover:text-emerald-450 transition-colors">
                      {option.label}
                    </h3>
                    <p className="text-neutral-400 text-[11px] leading-relaxed">
                      {option.desc}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* 3. CONTACT FORM */}
      <section id="contact-form-section" className="relative w-full max-w-4xl mx-auto py-16 md:py-28 scroll-mt-28">
        <div className="text-center max-w-3xl space-y-4 mb-12">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Direct Dispatch
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight">
            Send Us a Message
          </h2>
        </div>

        <motion.div 
          className="group relative overflow-hidden rounded-3xl border border-neutral-900 bg-neutral-950/45 p-6 sm:p-10 shadow-2xl flex flex-col justify-center min-h-[460px] text-left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          {/* Backlight glow */}
          <div className="absolute inset-0 bg-emerald-500/[0.012] blur-3xl rounded-full pointer-events-none" />

          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form 
                key="form"
                onSubmit={handleSubmit}
                className="space-y-6 relative z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label htmlFor="name-field" className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-450">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-555" />
                      <input
                        id="name-field"
                        type="text"
                        name="name"
                        required
                        placeholder="Enter your name..."
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2.5 bg-black/60 border border-neutral-900 rounded-xl text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all"
                      />
                    </div>
                  </div>

                  {/* Organization Input */}
                  <div className="space-y-2">
                    <label htmlFor="org-field" className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-450">Organization</label>
                    <div className="relative">
                      <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-555" />
                      <input
                        id="org-field"
                        type="text"
                        name="organization"
                        required
                        placeholder="Company name..."
                        value={formData.organization}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2.5 bg-black/60 border border-neutral-900 rounded-xl text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email Input */}
                  <div className="space-y-2">
                    <label htmlFor="email-field" className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-455">Work Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-555" />
                      <input
                        id="email-field"
                        type="email"
                        name="email"
                        required
                        placeholder="Enter your email..."
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2.5 bg-black/60 border border-neutral-900 rounded-xl text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone Input */}
                  <div className="space-y-2">
                    <label htmlFor="phone-field" className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-455">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-555" />
                      <input
                        id="phone-field"
                        type="tel"
                        name="phone"
                        required
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2.5 bg-black/60 border border-neutral-900 rounded-xl text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {/* Selection Selector */}
                  <div className="space-y-2">
                    <label htmlFor="inquiry-select" className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-455">Inquiry Type</label>
                    <select
                      id="inquiry-select"
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-black/60 border border-neutral-900 rounded-xl text-xs font-mono text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all cursor-pointer"
                    >
                      <option value="Book Demo" className="bg-neutral-950 text-white">Book a Demo</option>
                      <option value="Sales Inquiry" className="bg-neutral-950 text-white">Sales Inquiry</option>
                      <option value="Partnership Inquiry" className="bg-neutral-950 text-white">Partnership Inquiry</option>
                      <option value="Support" className="bg-neutral-950 text-white">Support & Service</option>
                    </select>
                  </div>

                  {/* Message TextArea */}
                  <div className="space-y-2">
                    <label htmlFor="message-field" className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-455">Message</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3.5 top-3 w-4 h-4 text-neutral-550" />
                      <textarea
                        id="message-field"
                        name="message"
                        required
                        rows={4}
                        placeholder="Tell us about your operations and grain quality goals..."
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2.5 bg-black/60 border border-neutral-900 rounded-xl text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  onMouseEnter={() => setIsHoveredSubmit(true)}
                  onMouseLeave={() => setIsHoveredSubmit(false)}
                  className="w-full bg-white text-black hover:bg-neutral-200 font-semibold rounded-full py-3 h-11 text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm transition-all duration-300 group cursor-pointer"
                >
                  <span>Submit Inquiry</span>
                  <motion.span
                    animate={{ x: isHoveredSubmit ? 3 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  >
                    <ArrowRight className="w-4 h-4 text-neutral-600 group-hover:text-black" />
                  </motion.span>
                </Button>
              </motion.form>
            ) : (
              <motion.div 
                key="success"
                className="flex flex-col items-center justify-center gap-2 p-6 text-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 350, damping: 20 }}
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3 shadow-md">
                  <Check className="w-6 h-6" />
                </div>
                <span className="font-extrabold text-lg text-white">Inquiry Received</span>
                <p className="text-neutral-400 text-xs sm:text-sm max-w-sm mt-2 leading-relaxed">
                  Thank you, <span className="text-white font-semibold">{formData.name}</span>. We have logged your request for <span className="text-emerald-400 font-mono">{formData.interest}</span>.
                </p>
                <p className="text-neutral-550 text-[10px] sm:text-xs max-w-sm mt-1 leading-normal">
                  A AgriQ representative will contact you at <span className="font-mono text-neutral-400">{formData.email}</span> or <span className="font-mono text-neutral-400">{formData.phone}</span> within 24 hours.
                </p>
                <Button
                  onClick={() => {
                    setIsSubmitted(false)
                    setFormData({
                      name: "",
                      organization: "",
                      email: "",
                      phone: "",
                      interest: "Book Demo",
                      message: ""
                    })
                  }}
                  className="mt-6 border border-neutral-900 bg-neutral-950 text-neutral-400 hover:bg-neutral-900 hover:text-white rounded-full px-5 py-2 h-8.5 text-xs font-mono cursor-pointer"
                >
                  Send Another Message
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* 4. OFFICE INFORMATION */}
      <section className="relative w-full max-w-5xl mx-auto py-16 md:py-28 flex flex-col items-center space-y-12">
        <div className="text-center max-w-3xl space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Locations
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight">
            Our Global Offices
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm max-w-lg mx-auto">
            Connect with our localized regional operations hubs or drop by our headquarters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full text-left">
          {/* Office 1: HQ */}
          <div className="group relative bg-neutral-950/35 border border-neutral-900 hover:border-emerald-500/20 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-stretch transition-all duration-300 overflow-hidden min-h-[200px]">
            <div className="flex-1 space-y-4">
              <div>
                <span className="text-[9px] font-mono text-neutral-500 font-bold uppercase tracking-wider">HEADQUARTERS</span>
                <h3 className="text-base sm:text-lg font-bold text-white mt-1">San Francisco, US</h3>
              </div>
              <div className="space-y-2 text-xs text-neutral-400">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>100 Vercel Way, Suite 400, San Francisco, CA 94107</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="font-mono">solutions@agriq.ai</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="font-mono">+1 (800) 555-AGRI</span>
                </div>
              </div>
            </div>

            {/* Stylized Abstract Mini Map Grid */}
            <div className="w-full md:w-[150px] aspect-[4/3] md:aspect-square bg-neutral-900/40 rounded-xl border border-neutral-900/60 p-3 overflow-hidden flex items-center justify-center relative select-none shrink-0">
              <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle,rgba(255,255,255,0.4)_1px,transparent_1px)] bg-[size:10px_10px]" />
              <svg viewBox="0 0 100 100" className="w-full h-full text-neutral-800">
                <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="1" />
                <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
                <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
                <circle cx="50" cy="50" r="4.5" fill="#10b981" />
                <circle cx="50" cy="50" r="10" fill="none" stroke="#10b981" strokeWidth="0.5" className="animate-pulse" />
              </svg>
            </div>
          </div>

          {/* Office 2: India hub */}
          <div className="group relative bg-neutral-950/35 border border-neutral-900 hover:border-emerald-500/20 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-stretch transition-all duration-300 overflow-hidden min-h-[200px]">
            <div className="flex-1 space-y-4">
              <div>
                <span className="text-[9px] font-mono text-neutral-500 font-bold uppercase tracking-wider">APAC OPERATIONS</span>
                <h3 className="text-base sm:text-lg font-bold text-white mt-1">Gurugram, India</h3>
              </div>
              <div className="space-y-2 text-xs text-neutral-400">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Plot 42, Sector 18, Gurugram, Haryana 122015</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="font-mono">apac@agriq.ai</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="font-mono">+91 124 555 9800</span>
                </div>
              </div>
            </div>

            {/* Stylized Abstract Mini Map Grid */}
            <div className="w-full md:w-[150px] aspect-[4/3] md:aspect-square bg-neutral-900/40 rounded-xl border border-neutral-900/60 p-3 overflow-hidden flex items-center justify-center relative select-none shrink-0">
              <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle,rgba(255,255,255,0.4)_1px,transparent_1px)] bg-[size:10px_10px]" />
              <svg viewBox="0 0 100 100" className="w-full h-full text-neutral-800">
                <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="1" />
                <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
                <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
                <circle cx="35" cy="40" r="4.5" fill="#10b981" />
                <circle cx="35" cy="40" r="10" fill="none" stroke="#10b981" strokeWidth="0.5" className="animate-pulse" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ PREVIEW */}
      <section className="relative w-full max-w-4xl mx-auto py-16 md:py-28 flex flex-col items-center space-y-12">
        <div className="text-center max-w-3xl space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            FAQ
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="w-full border border-neutral-900 bg-neutral-950/30 rounded-2xl overflow-hidden divide-y divide-neutral-900 text-left">
          {FAQS.map((faq, idx) => {
            const isOpen = activeFaqIndex === idx
            return (
              <div key={idx} className="w-full transition-colors hover:bg-neutral-950/50">
                <button
                  onClick={() => setActiveFaqIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-emerald-450 shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-neutral-500 transition-transform duration-300 shrink-0 ml-4 ${isOpen ? "rotate-180 text-emerald-400" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-[11px] sm:text-xs text-neutral-450 leading-relaxed max-w-3xl ml-6">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </section>

      {/* 6. CTA BANNER */}
      <section className="relative w-full max-w-4xl mx-auto py-16 md:py-28">
        <motion.div 
          className="relative overflow-hidden rounded-3xl border border-neutral-900 bg-neutral-950/45 p-12 md:p-16 text-center shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          {/* Glow effects */}
          <div className="absolute inset-0 bg-emerald-500/[0.015] blur-3xl rounded-full pointer-events-none" />
          
          <div 
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, #34d399 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 text-xs font-semibold tracking-wider text-emerald-450 uppercase font-mono">
              Ready to scale?
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Smarter Quality Management Starts{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">
                Here
              </span>
            </h2>

            <p className="text-neutral-400 text-sm md:text-base max-w-md mx-auto leading-relaxed">
              Explore our technical resources or speak directly with our engineering team.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button
                size="lg"
                onClick={scrollToForm}
                className="bg-white text-black hover:bg-neutral-200 font-semibold rounded-full px-8 py-6 text-sm shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300 group flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer"
              >
                <span>Select Inquiry Topic</span>
                <ArrowRight className="w-4 h-4 text-neutral-600 group-hover:text-black group-hover:translate-x-0.5 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  window.location.href = "/blog"
                }}
                className="border-neutral-900 bg-black/40 hover:bg-neutral-900/60 hover:text-white text-neutral-350 rounded-full px-8 py-6 text-sm flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer"
              >
                <span>Read Documentation</span>
                <ArrowUpRight className="w-4.5 h-4.5 text-neutral-500" />
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  )
}
