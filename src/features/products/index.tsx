import SEO from "@/components/seo/SEO"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { 
  ArrowRight, 
  ArrowUpRight, 
  Zap, 
  DollarSign, 
  Database, 
  Eye, 
  ChevronRight, 
  UserPlus, 
  Calculator, 
  FileText, 
  Layers, 
  Code2, 
  Sparkles, 
  Play, 
  CheckCircle2, 
  Award, 
  TrendingUp, 
  Coins,
  Scan,
  Clock
} from "lucide-react"
import { Button } from "@/components/ui/button"

// Custom animated count-up statistic component
function CountUp({ end, duration = 2, decimals = 0, suffix = "", prefix = "" }: { end: number, duration?: number, decimals?: number, suffix?: string, prefix?: string }) {
  const [count, setCount] = useState(0)
  const elementRef = useRef<HTMLSpanElement>(null)
  const isElementInView = useInView(elementRef, { once: true, margin: "-100px" })

  useEffect(() => {
    if (!isElementInView) return
    const start = 0
    const startTime = performance.now()
    
    const updateCount = (now: number) => {
      const progress = Math.min((now - startTime) / (duration * 1000), 1)
      const easeProgress = progress * (2 - progress) // easeOutQuad
      const currentCount = start + easeProgress * (end - start)
      setCount(currentCount)
      
      if (progress < 1) {
        requestAnimationFrame(updateCount)
      }
    }
    
    requestAnimationFrame(updateCount)
  }, [end, duration, isElementInView])

  return (
    <span ref={elementRef} className="font-mono font-bold tracking-tight">
      {prefix}
      {count.toFixed(decimals)}
      {suffix}
    </span>
  )
}

// Global Animation Variants
const FADE_UP_VARIANTS = {
  hidden: { opacity: 0, y: 25 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } 
  }
}

const STAGGER_CONTAINER_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08
    }
  }
}

interface WorkflowStep {
  id: string
  title: string
  icon: React.ComponentType<{ className?: string }>
  description: string
  details: string[]
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: "onboarding",
    title: "Farmer Onboarding",
    icon: UserPlus,
    description: "Growers register via FPO mobile hubs, generating unique IDs.",
    details: ["Biometric verification", "Landholding coordinates mapping", "Mobile wallet link"]
  },
  {
    id: "scanning",
    title: "Quality Scan",
    icon: Scan, // Using custom SVG Scan wrapper defined locally or custom icon
    description: "Lot quality is assessed at check-in via multi-spectral scanners.",
    details: ["Capacitive moisture logs", "Toxin safety scan", "Macro anomaly checks"]
  },
  {
    id: "ledgering",
    title: "Batch Ledgering",
    icon: Database,
    description: "Scan parameters generate cryptographic batch receipts.",
    details: ["Blockchain anchored logs", "Automatic grade seals", "Weighbridge weight link"]
  },
  {
    id: "pricing",
    title: "Quality Pricing",
    icon: Calculator,
    description: "Rates are calculated dynamically based on verified moisture metrics.",
    details: ["Moisture multiplier card", "Dispute-free rate locks", "Transparent fee breakdown"]
  },
  {
    id: "settling",
    title: "Clearance Payout",
    icon: Coins,
    description: "Payout checks are clear and direct to mobile wallets in minutes.",
    details: ["Automated bank settlement", "FPO fee deductions", "Instant SMS receipt"]
  },
  {
    id: "tracking",
    title: "Traceability Link",
    icon: LinkIcon, // Using local Link icon
    description: "Lot history travels downstream to enterprise buyers.",
    details: ["Cryptographic certificate", "Silo location anchor", "Transit ledger history"]
  }
]

type ShowcaseTab = "ledger" | "matrix" | "analytics"

export default function ProductsPage() {
  const [activeWorkflowStep, setActiveWorkflowStep] = useState<string>("onboarding")
  const [activeShowcaseTab, setActiveShowcaseTab] = useState<ShowcaseTab>("ledger")
  const [isHoveredCta, setIsHoveredCta] = useState(false)

  return (
    <div className="flex flex-col w-full space-y-24 md:space-y-32">
      <SEO 
        title="Products Suite & Sourcing Ledger" 
        description="Streamline raw grain ingestion, moisture calibration, weighbridge ticketing, digital wallets settlement, and ERP integration with AgriQ Procure." 
        canonicalUrl="/products"
      />
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[75vh] flex flex-col justify-center items-center pt-28 pb-16 md:pt-36 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 w-full items-center px-6 max-w-7xl mx-auto">
          
          {/* Hero Left: Copy & Actions */}
          <div className="lg:col-span-6 flex flex-col items-start space-y-6 text-left">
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
                AgriQ Procure v2.0 <Sparkles className="w-3 h-3 text-emerald-400" />
              </span>
            </motion.div>

            <motion.h1 
              className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tighter text-white leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Digitize Agricultural{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">
                Procurement at Scale
              </span>
            </motion.h1>

            <motion.p 
              className="text-neutral-400 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Streamline procurement, improve transparency, and connect crop quality with pricing. Replace disputes with verifiable sensor parameters and instant digital settlements.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Button
                size="lg"
                className="bg-white text-black hover:bg-neutral-200 font-semibold rounded-full px-8 py-6 text-sm shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300 group flex items-center justify-center gap-2"
                onMouseEnter={() => setIsHoveredCta(true)}
                onMouseLeave={() => setIsHoveredCta(false)}
              >
                Book Demo
                <motion.span
                  animate={{ x: isHoveredCta ? 4 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  <ArrowRight className="w-4.5 h-4.5" />
                </motion.span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-neutral-800 bg-black/40 hover:bg-neutral-900/60 hover:text-white text-neutral-300 rounded-full px-8 py-6 text-sm flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-neutral-300 text-neutral-300" />
                Watch Walkthrough
              </Button>
            </motion.div>
          </div>

          {/* Hero Right: Live Gateway Streams Mockup */}
          <motion.div 
            className="lg:col-span-6 w-full flex justify-center items-center relative min-h-[300px] sm:min-h-[400px]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute inset-0 bg-emerald-500/[0.02] blur-3xl rounded-full pointer-events-none" />

            <div className="w-full max-w-[450px] border border-neutral-900 bg-neutral-950/80 rounded-2xl p-5 overflow-hidden text-left font-mono text-xs text-neutral-400">
              
              {/* Header bar */}
              <div className="flex items-center justify-between pb-3 border-b border-neutral-900 mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
                  <span className="text-[10px] text-neutral-600 ml-2">agriq-procure-stream</span>
                </div>
                <span className="text-[9px] text-emerald-450 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">LIVE_PAY_RAILS</span>
              </div>

              {/* Console log list */}
              <div className="space-y-3 min-h-[220px]">
                <div className="text-neutral-600">{"// Ingesting scale & scan telemetry from Hub-Punjab-B"}</div>
                
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-white">{"[WEIGHBRIDGE_IN]"}</span>
                    <span className="text-neutral-500">12:42:04</span>
                  </div>
                  <div className="pl-3 text-neutral-500">LOT: #AQ-77402 | TRUCK_ID: PB-02-Y942 | WEIGHT: 14.85 MT</div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-emerald-400">{"[SPECTRAL_SCAN]"}</span>
                    <span className="text-neutral-500">12:42:12</span>
                  </div>
                  <div className="pl-3 text-neutral-300">MOISTURE: 12.2% | GRADE: A | REJECTION_INDEX: 0.0%</div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-teal-400">{"[PRICE_LOCK]"}</span>
                    <span className="text-neutral-500">12:42:15</span>
                  </div>
                  <div className="pl-3 text-white">MULTIPLIER: 1.15x | PAYOUT: $3,240.00 | CONTRACT: SECURED</div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-emerald-450 animate-pulse">{"[PAYMENT_DISPATCHED]"}</span>
                    <span className="text-neutral-500">12:42:18</span>
                  </div>
                  <div className="pl-3 text-emerald-400">STATUS: SETTLED (cleared to grower wallet in 2.4s)</div>
                </div>
              </div>

              {/* Status footer */}
              <div className="pt-3 border-t border-neutral-900 mt-4 flex justify-between text-[9px] text-neutral-600">
                <span>GATEWAY: ON</span>
                <span>VOL: $42,410,950</span>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* 2. KEY BENEFITS SECTION */}
      <section className="relative w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 py-16 md:py-28">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl space-y-4 px-6">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Product Benefits
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Operational Benefits
          </motion.h2>
        </div>

        {/* 4 Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full px-6"
          variants={STAGGER_CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {[
            {
              title: "Faster Procurement",
              desc: "Skip visual queues. Direct check-ins and 30-second automated scans accelerate weighbridge logistics by 85%.",
              icon: Zap
            },
            {
              title: "Transparent Pricing",
              desc: "Pricing is bound directly to moisture and purity metrics. Farmers get objective rates, eliminating disputes.",
              icon: DollarSign
            },
            {
              title: "Digital Quality Records",
              desc: "Every scan generates an immutable on-chain record linked to the grower's ID, enabling total trade compliance.",
              icon: Database
            },
            {
              title: "Supply Chain Visibility",
              desc: "Track grain batches from local procurement hubs up to processing silos and global exporters in real-time.",
              icon: Eye
            }
          ].map((benefit, index) => (
            <motion.div
              key={index}
              variants={FADE_UP_VARIANTS}
              className="group relative bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between overflow-hidden min-h-[220px] text-left shadow-sm hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
            >
              <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="absolute inset-0 bg-emerald-500/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg border border-neutral-855 bg-neutral-900/30 flex items-center justify-center text-neutral-450 group-hover:text-emerald-400 group-hover:border-emerald-500/10 transition-all duration-300">
                  <benefit.icon className="w-5.5 h-5.5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-white group-hover:text-neutral-100 transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 3. PROCUREMENT WORKFLOW TIMELINE */}
      <section className="relative w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 py-16 md:py-28">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl space-y-4 px-6">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Operational Lifecycle
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            The Procurement Workflow
          </motion.h2>
          <p className="text-neutral-400 text-sm md:text-base max-w-lg mx-auto">
            A fully synchronized digital journey tracing crop arrivals to farmer payouts.
          </p>
        </div>

        {/* Process timeline panel */}
        <div className="w-full border border-neutral-900 bg-neutral-950/20 rounded-2xl p-6 md:p-8 overflow-hidden relative mx-6 md:mx-0">
          
          {/* Animated line (Desktop) */}
          <div className="hidden lg:block absolute left-12 right-12 top-14 h-[2px] bg-neutral-900 overflow-hidden pointer-events-none">
            <motion.div 
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 w-[55%]"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            />
          </div>

          {/* Desktop row nodes */}
          <div className="hidden lg:grid grid-cols-6 gap-4 relative z-10">
            {WORKFLOW_STEPS.map((step, idx) => {
              const StepIcon = step.icon
              const isSelected = activeWorkflowStep === step.id
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveWorkflowStep(step.id)}
                  className="flex flex-col items-center text-center space-y-3 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 rounded-lg"
                >
                  <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    isSelected 
                      ? "bg-emerald-500/10 border-emerald-400 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.25)]" 
                      : "bg-neutral-950 border-neutral-850 text-neutral-500 group-hover:border-neutral-700 group-hover:text-neutral-350"
                  }`}>
                    <StepIcon className="w-5.5 h-5.5" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-neutral-500 font-bold block uppercase">Step {idx + 1}</span>
                    <span className={`text-xs font-bold transition-colors ${
                      isSelected ? "text-emerald-400" : "text-neutral-350"
                    }`}>
                      {step.title}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Mobile vertical list */}
          <div className="lg:hidden flex flex-col space-y-6 relative z-10 text-left">
            <div className="absolute left-[22px] top-[10px] bottom-[10px] w-0.5 bg-neutral-900" />
            
            {WORKFLOW_STEPS.map((step, idx) => {
              const StepIcon = step.icon
              const isSelected = activeWorkflowStep === step.id
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveWorkflowStep(step.id)}
                  className="flex items-start gap-4 cursor-pointer text-left w-full focus:outline-none"
                >
                  <div className={`w-11 h-11 rounded-full border flex items-center justify-center z-10 shrink-0 transition-all duration-300 ${
                    isSelected 
                      ? "bg-emerald-500/10 border-emerald-400 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.2)]" 
                      : "bg-neutral-950 border-neutral-850 text-neutral-500"
                  }`}>
                    <StepIcon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 pt-1.5 border-b border-neutral-900/60 pb-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-neutral-500 font-bold">STEP {idx + 1}</span>
                      <ChevronRight className={`w-3.5 h-3.5 text-neutral-500 transition-transform ${isSelected ? "rotate-90 text-emerald-400" : ""}`} />
                    </div>
                    <h4 className={`text-sm font-bold mt-0.5 ${isSelected ? "text-emerald-400" : "text-white"}`}>
                      {step.title}
                    </h4>
                    
                    <AnimatePresence>
                      {isSelected && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-2 text-xs text-neutral-400 space-y-2 overflow-hidden"
                        >
                          <p>{step.description}</p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {step.details.map((det, dIdx) => (
                              <span key={dIdx} className="px-2 py-0.5 rounded-md bg-neutral-900 border border-neutral-850 text-[9px] text-neutral-400 font-mono">
                                {det}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Desktop details card */}
          <div className="hidden lg:block mt-8 pt-6 border-t border-neutral-900 text-left">
            <AnimatePresence mode="wait">
              {WORKFLOW_STEPS.map((step) => {
                if (step.id !== activeWorkflowStep) return null
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                  >
                    <div className="md:col-span-8 space-y-2">
                      <div className="text-[10px] font-mono font-bold tracking-wider text-emerald-400 uppercase">
                        Workflow Stage Details: {step.title}
                      </div>
                      <h3 className="text-xl font-bold text-white">
                        {step.title}
                      </h3>
                      <p className="text-neutral-450 text-sm leading-relaxed max-w-2xl">
                        {step.description}
                      </p>
                    </div>
                    <div className="md:col-span-4 flex flex-col space-y-2">
                      <div className="text-[9px] font-mono text-neutral-500 font-bold uppercase mb-1">Process Data Logs</div>
                      {step.details.map((detail, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-955 border border-neutral-900 text-xs font-mono text-neutral-350">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>

        </div>

      </section>

      {/* 4. PLATFORM SHOWCASE (Interactive Mock Console) */}
      <section className="relative w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 py-16 md:py-28">
        
        {/* Header */}
        <div className="text-center max-w-3xl space-y-4 px-6">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Product Showcase
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white animate-fade-in"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            The AgriQ Procure Console
          </motion.h2>
          <p className="text-neutral-400 text-sm md:text-base max-w-lg mx-auto">
            Manage incoming grain deliveries, inspect sensor readings, and track payout logs in a single console.
          </p>
        </div>

        {/* Console Box */}
        <div className="w-full border border-neutral-900 hover:border-neutral-800/80 bg-neutral-950/50 backdrop-blur-md rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.3)] transition-all duration-300 overflow-hidden flex flex-col min-h-[480px] text-left mx-6 md:mx-0">
          
          {/* OS Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-900 bg-neutral-950/40">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
              <span className="text-[10px] text-neutral-600 font-mono ml-4 select-none">agriq-procure-v2.0</span>
            </div>
            
            {/* Tabs */}
            <div className="flex bg-neutral-900/80 p-0.5 rounded-full border border-neutral-800/60">
              {(["ledger", "matrix", "analytics"] as ShowcaseTab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveShowcaseTab(tab)}
                  className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wide transition-all duration-300 capitalize focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 ${
                    activeShowcaseTab === tab 
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/15" 
                      : "text-neutral-500 hover:text-neutral-350 border border-transparent"
                  }`}
                >
                  {tab === "ledger" ? "Batch Ledger" : tab === "matrix" ? "Pricing Card" : "System Analytics"}
                </button>
              ))}
            </div>
          </div>

          {/* Display screen */}
          <div className="p-6 flex-1 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              
              {/* Batch Ledger */}
              {activeShowcaseTab === "ledger" && (
                <motion.div
                  key="ledger"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono text-neutral-450 font-bold uppercase tracking-wider">Active Sourcing Feed</span>
                    <span className="text-[9px] font-mono text-emerald-450 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                      AUTO_CLEAR: ON
                    </span>
                  </div>

                  <div className="overflow-x-auto flex-1">
                    <table className="w-full text-xs font-mono">
                      <thead>
                        <tr className="text-neutral-500 border-b border-neutral-900/60 text-left">
                          <th className="pb-2">BATCH_ID</th>
                          <th className="pb-2">SUPPLIER_FPO</th>
                          <th className="pb-2 text-center">MOISTURE</th>
                          <th className="pb-2 text-center">GRADE</th>
                          <th className="pb-2 text-right">RATE/TON</th>
                          <th className="pb-2 text-right">PAYOUT</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-900/40 text-neutral-300">
                        {[
                          { id: "#AQ-8841", supplier: "Punjab Growers A", moisture: "12.1%", grade: "A", rate: "$240", payout: "$2,880.00", active: true },
                          { id: "#AQ-8839", supplier: "Sutlej FPO Hub", moisture: "12.8%", grade: "A", rate: "$240", payout: "$3,600.00", active: true },
                          { id: "#AQ-8835", supplier: "Malwa Cooperative", moisture: "14.2%", grade: "B", rate: "$210", payout: "$1,890.00", active: false },
                          { id: "#AQ-8830", supplier: "Amritsar Farmers B", moisture: "11.9%", grade: "A", rate: "$240", payout: "$4,320.00", active: true }
                        ].map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-neutral-900/20">
                            <td className="py-2.5 font-bold text-white">{row.id}</td>
                            <td className="py-2.5">{row.supplier}</td>
                            <td className="py-2.5 text-center text-emerald-400">{row.moisture}</td>
                            <td className="py-2.5 text-center">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                row.grade === "A" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/15" : "bg-teal-500/10 text-teal-400 border border-teal-500/15"
                              }`}>
                                {row.grade}
                              </span>
                            </td>
                            <td className="py-2.5 text-right">{row.rate}</td>
                            <td className="py-2.5 text-right text-white font-bold">{row.payout}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}

              {/* Pricing Matrix */}
              {activeShowcaseTab === "matrix" && (
                <motion.div
                  key="matrix"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 flex flex-col justify-between"
                >
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-mono text-neutral-450 font-bold uppercase tracking-wider">Moisture-Linked Multipliers</span>
                    <span className="text-[10px] font-mono text-neutral-500">BASE_RATE: $200.00/TON</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1 items-stretch">
                    {[
                      { moisture: "10.0% - 12.0%", grade: "Grade A+", multiplier: "1.20x", rate: "$240", status: "Premium Payout", border: "border-emerald-500/30 bg-emerald-500/5" },
                      { moisture: "12.1% - 14.0%", grade: "Grade A", multiplier: "1.00x", rate: "$200", status: "Standard Payout", border: "border-neutral-900 bg-neutral-900/10" },
                      { moisture: "> 14.5%", grade: "Grade B / Reject", multiplier: "0.80x / Hold", rate: "$160", status: "Quality Deduction", border: "border-neutral-900 bg-neutral-900/10" }
                    ].map((card, cIdx) => (
                      <div key={cIdx} className={`rounded-xl p-4 border flex flex-col justify-between text-left ${card.border}`}>
                        <div className="space-y-1">
                          <div className="text-[10px] text-neutral-500 font-bold uppercase font-mono">Moisture Level</div>
                          <div className="text-sm font-bold text-white font-mono">{card.moisture}</div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-neutral-900/60 space-y-1">
                          <div className="flex justify-between text-xs font-mono">
                            <span className="text-neutral-500">Grade Index:</span>
                            <span className="text-white font-bold">{card.grade}</span>
                          </div>
                          <div className="flex justify-between text-xs font-mono">
                            <span className="text-neutral-500">Pricing Lock:</span>
                            <span className="text-emerald-400 font-extrabold">{card.multiplier}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Analytics */}
              {activeShowcaseTab === "analytics" && (
                <motion.div
                  key="analytics"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 flex flex-col justify-between"
                >
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-mono text-neutral-450 font-bold uppercase tracking-wider">Platform Performance Telemetry</span>
                    <span className="text-[10px] font-mono text-neutral-500">LAST_SYNC: JUST NOW</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1 items-stretch">
                    
                    {/* Left: Speedometer Card */}
                    <div className="border border-neutral-900 bg-neutral-900/20 rounded-xl p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 uppercase font-bold">
                        <span>Settle Cycle Velocity</span>
                        <Clock className="w-3.5 h-3.5" />
                      </div>
                      <div className="py-4 text-left">
                        <div className="text-3xl font-extrabold text-white font-mono">2.4 min</div>
                        <div className="text-[10px] text-emerald-400 font-mono mt-1">95.8% faster than industry standard</div>
                      </div>
                      <div className="h-1 bg-neutral-950 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-emerald-500"
                          initial={{ width: 0 }}
                          animate={{ width: "95%" }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                        />
                      </div>
                    </div>

                    {/* Right: volume telemetry */}
                    <div className="border border-neutral-900 bg-neutral-900/20 rounded-xl p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 uppercase font-bold">
                        <span>Total Sourced Volume</span>
                        <TrendingUp className="w-3.5 h-3.5" />
                      </div>
                      <div className="py-4 text-left">
                        <div className="text-3xl font-extrabold text-white font-mono">180,410 MT</div>
                        <div className="text-[10px] text-neutral-500 font-mono mt-1">Processed across 4 regional nodes</div>
                      </div>
                      <div className="flex justify-between text-[9px] font-mono text-neutral-600">
                        <span>2024: 120k MT</span>
                        <span>2025: 180k MT (+50%)</span>
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>

      </section>

      {/* 5. FEATURE GRID SECTION */}
      <section className="relative w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 py-16 md:py-28">
        
        {/* Header */}
        <div className="text-center max-w-3xl space-y-4 px-6">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Feature Matrix
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white animate-fade-in"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Procurement Product Architecture
          </motion.h2>
          <p className="text-neutral-400 text-sm md:text-base max-w-lg mx-auto">
            AgriQ Procure encapsulates weighbridge checking, diagnostic testing, ledgers, and API rails in a single product.
          </p>
        </div>

        {/* 3x2 Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full px-6"
          variants={STAGGER_CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {[
            {
              title: "Automated Farmer Onboarding",
              desc: "Quick farmer registration with biometric validation, mobile wallet mapping, and landholding coordinate locking.",
              icon: UserPlus
            },
            {
              title: "Moisture-Linked Pricing Engine",
              desc: "Dynamic calculators automatically apply price scaling multipliers based on moisture check thresholds.",
              icon: Calculator
            },
            {
              title: "Instant Weighbridge Receipts",
              desc: "Direct integration with regional scale weight logs, printing digital receipts for growers instantly.",
              icon: FileText
            },
            {
              title: "High-Speed Payout Rails",
              desc: "Clears payments directly to linked mobile wallets and bank accounts in minutes, eliminating cash hold disputes.",
              icon: ArrowUpRight
            },
            {
              title: "Dynamic Lot Segregation",
              desc: "Automatically routes incoming grain lots to designated warehouse siloes based on verified grade characteristics.",
              icon: Layers
            },
            {
              title: "API Webhooks & ERP Linkage",
              desc: "Synchronizes ticket weight logs and final transaction states directly to corporate ERP systems (SAP, Oracle).",
              icon: Code2
            }
          ].map((feat, index) => (
            <motion.div
              key={index}
              variants={FADE_UP_VARIANTS}
              whileHover={{ y: -4 }}
              className="group relative bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between overflow-hidden min-h-[200px] text-left shadow-sm hover:shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
            >
              <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg border border-neutral-855 bg-neutral-900/30 flex items-center justify-center text-neutral-450 group-hover:text-emerald-400 group-hover:border-emerald-500/10 transition-all duration-300">
                  <feat.icon className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-neutral-450 text-xs leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </section>

      {/* 6. BUSINESS OUTCOMES SECTION */}
      <section className="relative w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 py-16 md:py-28">
        
        {/* Header */}
        <div className="text-center max-w-3xl space-y-4 px-6">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Operational Value
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white animate-fade-in"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Verified Sourcing Metrics
          </motion.h2>
        </div>

        {/* 4 Stats Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full px-6"
          variants={STAGGER_CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {[
            {
              label: "Settlement Speed",
              end: 95,
              decimals: 0,
              suffix: "% decrease",
              desc: "From weighbridge check-in to cleared payment completion.",
              icon: Clock
            },
            {
              label: "Grade Leakage",
              end: 0,
              decimals: 0,
              suffix: "% leakage",
              desc: "Quality disputes and pricing deviations completely eliminated.",
              icon: Award
            },
            {
              label: "Processed Volume",
              end: 42.4,
              decimals: 1,
              prefix: "$",
              suffix: "M+",
              desc: "Total value of raw agricultural trades settled on-chain.",
              icon: Coins
            },
            {
              label: "Grower Retention Lift",
              end: 45,
              decimals: 0,
              prefix: "+",
              suffix: "% retention",
              desc: "Increase in recurring farmer crop lot drop-offs at hubs.",
              icon: UserPlus
            }
          ].map((stat, index) => (
            <motion.div
              key={index}
              variants={FADE_UP_VARIANTS}
              whileHover={{ y: -4 }}
              className="group relative bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between overflow-hidden min-h-[220px] text-left shadow-sm hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <div className="space-y-2">
                <div className="w-8 h-8 rounded-lg border border-neutral-850 bg-neutral-900/30 flex items-center justify-center text-neutral-450 group-hover:text-emerald-400 group-hover:border-emerald-500/10 transition-all duration-300">
                  <stat.icon className="w-4.5 h-4.5" />
                </div>
                
                <div className="text-3xl font-bold text-white tracking-tight pt-2">
                  <CountUp 
                    end={stat.end} 
                    decimals={stat.decimals} 
                    suffix={stat.suffix} 
                    prefix={stat.prefix} 
                  />
                </div>
                
                <div className="text-sm font-semibold text-neutral-200 group-hover:text-emerald-350 transition-colors">
                  {stat.label}
                </div>
              </div>

              <div className="text-xs text-neutral-450 mt-4 leading-relaxed">
                {stat.desc}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </section>

      {/* 7. CUSTOMER SUCCESS SECTION */}
      <section className="relative w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 py-16 md:py-28">
        
        {/* Header */}
        <div className="text-center max-w-3xl space-y-4 px-6">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Success Story
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white animate-fade-in"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Sourcing Digitization in Practice
          </motion.h2>
        </div>

        {/* Success Quote Card */}
        <motion.div 
          className="relative overflow-hidden rounded-3xl border border-neutral-900 hover:border-neutral-805 bg-neutral-950/40 p-8 md:p-12 text-left shadow-2xl max-w-4xl w-full px-6 md:px-12 hover:shadow-[0_10px_45px_rgba(0,0,0,0.3)] transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute inset-0 bg-emerald-500/[0.01] pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left: Testimonial details (Col 8) */}
            <div className="md:col-span-8 space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 text-[10px] font-mono uppercase text-emerald-450 font-bold tracking-wider">
                Partner Spotlight
              </span>

              <p className="text-neutral-300 text-lg md:text-xl font-normal leading-relaxed">
                "The AgriQ Procure app and IPhy device together have been very helpful for our work. The reports are easy to understand and the support from the Froots team is excellent. I would definitely recommend this solution to other farmer groups."
              </p>

              <div className="space-y-1.5 pt-4 border-t border-neutral-900/60">
                <div className="text-sm font-bold text-white">Ranjeet Singh</div>
                <div className="text-xs text-neutral-500 font-mono">BOD, Korapur FPO</div>
              </div>
            </div>

            {/* Right: Metrics box (Col 4) */}
            <div className="md:col-span-4 bg-neutral-900/20 border border-neutral-900 rounded-2xl p-6 space-y-4">
              <div className="text-[10px] font-mono text-neutral-500 font-bold uppercase tracking-wider">Korapur FPO Results</div>
              
              <div className="space-y-2">
                <div className="text-2xl font-bold font-mono text-emerald-450">16%</div>
                <div className="text-xs text-neutral-300">Better price realisation for registered growers.</div>
              </div>

              <div className="space-y-2 pt-2 border-t border-neutral-900/40">
                <div className="text-2xl font-bold font-mono text-white">50-60%</div>
                <div className="text-xs text-neutral-300">Average increase in procurement volumes.</div>
              </div>
            </div>

          </div>
        </motion.div>

      </section>

      {/* 8. CTA BANNER SECTION */}
      <section className="relative w-full max-w-4xl mx-auto py-16 md:py-28 px-6">
        <motion.div 
          className="relative overflow-hidden rounded-3xl border border-neutral-900 bg-neutral-950/40 p-12 md:p-16 text-center shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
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
              Ready to automate?
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white leading-tight">
              Digitize Sourcing Transactions Today
            </h2>

            <p className="text-neutral-455 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
              Connect AgriQ Procure to your weighbridges and ERP databases to manage transactions transparently.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button
                size="lg"
                className="bg-white text-black hover:bg-neutral-200 font-semibold rounded-full px-8 py-6 text-sm shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300 group flex items-center justify-center gap-2 w-full sm:w-auto"
                onMouseEnter={() => setIsHoveredCta(true)}
                onMouseLeave={() => setIsHoveredCta(false)}
              >
                Book Demo
                <motion.span
                  animate={{ x: isHoveredCta ? 4 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  <ArrowRight className="w-4.5 h-4.5" />
                </motion.span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-neutral-800 bg-black/40 hover:bg-neutral-900/60 hover:text-white text-neutral-300 rounded-full px-8 py-6 text-sm flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                Contact Sales
                <ArrowUpRight className="w-4.5 h-4.5 text-neutral-400" />
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  )
}

// Local custom icons to avoid naming overrides
function LinkIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  )
}


