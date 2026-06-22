import SEO from "@/components/seo/SEO"
import { useState, useRef, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import { 
  ArrowRight, 
  ArrowUpRight, 
  Check, 
  Minus, 
  Scale, 
  Scan, 
  Link2, 
  ShieldAlert, 
  Sparkles, 
  Clock, 
  Database, 
  TrendingUp, 
  Layers, 
  ShieldCheck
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

interface Solution {
  id: string
  title: string
  icon: React.ComponentType<{ className?: string }>
  tagline: string
  description: string
  benefits: string[]
  ctaText: string
}

const SOLUTIONS: Solution[] = [
  {
    id: "procurement",
    title: "Procurement Intelligence",
    icon: Scale,
    tagline: "Sourcing automation & digital ledgers",
    description: "Digitize and automate crop sourcing transactions, linking price quotes directly to physical grain quality profiles verified in real-time.",
    benefits: [
      "Dynamic quality-linked pricing models",
      "Automated contract generation for FPOs",
      "Direct ledger payouts within 2.4 minutes"
    ],
    ctaText: "Explore Sourcing Automation"
  },
  {
    id: "quality",
    title: "Quality Management",
    icon: Scan,
    tagline: "Spectrometer scan diagnostic suite",
    description: "Standardize quality checks using handheld multi-spectral sensors and AI computer vision algorithms, removing subjective errors.",
    benefits: [
      "Under 30-second grain grading validation",
      "Automated macro kernel fracture detection",
      "Direct moisture and temperature analysis log"
    ],
    ctaText: "Explore Diagnostic Scanning"
  },
  {
    id: "traceability",
    title: "Traceability Systems",
    icon: Link2,
    tagline: "Immutable batch lot tracking",
    description: "Secure customer trust and export logs with encrypted lot quality records linked to immutable blockchain ledgers.",
    benefits: [
      "Cryptographic lot quality cert stamps",
      "End-to-end supply route geo-linkage",
      "Auditable reports ready for export inspections"
    ],
    ctaText: "Explore Supply Traceability"
  },
  {
    id: "prediction",
    title: "Risk Prediction",
    icon: ShieldAlert,
    tagline: "Proactive grain safety warnings",
    description: "Ingest storage climate data to forecast mold decay, toxin accumulation, and spoilage risks days before damage occurs.",
    benefits: [
      "Preemptive aflatoxin limits alert",
      "Multi-sensor ambient warehouse telemetry",
      "Automated silo ventilation dispatch system"
    ],
    ctaText: "Explore Early Warning Radar"
  }
]

// Capabilities comparison matrix
interface CapabilityRow {
  name: string
  procurement: boolean
  quality: boolean
  traceability: boolean
  prediction: boolean
}

const CAPABILITIES: CapabilityRow[] = [
  { name: "Spectral Moisture Analysis", procurement: false, quality: true, traceability: false, prediction: true },
  { name: "Dynamic Payout Calculation", procurement: true, quality: false, traceability: false, prediction: false },
  { name: "Cryptographic Batch Sealing", procurement: false, quality: false, traceability: true, prediction: false },
  { name: "Silo Decay Risk Indexing", procurement: false, quality: false, traceability: false, prediction: true },
  { name: "Offline Data Synchronization", procurement: true, quality: true, traceability: false, prediction: false },
  { name: "Supply Route Geo-Tracking", procurement: false, quality: false, traceability: true, prediction: false },
  { name: "Enterprise API Integrations", procurement: true, quality: true, traceability: true, prediction: true },
  { name: "Custom AI Model Training", procurement: true, quality: true, traceability: false, prediction: true }
]

export default function SolutionsPage() {
  const [selectedMobileTab, setSelectedMobileTab] = useState<string>("procurement")
  const [isHoveredCta, setIsHoveredCta] = useState(false)
  const outcomesRef = useRef<HTMLDivElement>(null)
  const isOutcomesInView = useInView(outcomesRef, { once: true, margin: "-100px" })

  return (
    <div className="flex flex-col w-full space-y-24 md:space-y-32">
      <SEO 
        title="Platform Solutions Portfolio" 
        description="Explore AgriQ's modular solutions: smart crop procurement, handheld multi-spectral quality diagnostics, cryptographic lot tracking, and early warning spoilage risk forecasting." 
        canonicalUrl="/solutions"
      />
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[60vh] flex flex-col justify-center items-center pt-28 pb-16 md:pt-36 md:pb-28 overflow-hidden border-b border-neutral-900/60">
        
        {/* Subtle grid background */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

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
              Solutions Portfolio <Sparkles className="w-3 h-3 text-emerald-400" />
            </span>
          </motion.div>

          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tighter text-white leading-[1.1] max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Solutions for Modern{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">
              Agricultural Supply Chains
            </span>
          </motion.h1>

          <motion.p 
            className="text-neutral-400 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Digitize procurement, standardize quality, improve transparency, and predict risks. Our modular architecture integrates into your existing grain storage and trade networks.
          </motion.p>
        </div>
      </section>

      {/* 2. SOLUTION CARDS */}
      <section className="relative w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 py-16 md:py-28">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full px-6"
          variants={STAGGER_CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {SOLUTIONS.map((solution) => {
            const IconComponent = solution.icon
            return (
              <motion.div
                key={solution.id}
                variants={FADE_UP_VARIANTS}
                whileHover={{ y: -4 }}
                className="group relative bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-2xl p-6 md:p-8 transition-all duration-300 overflow-hidden flex flex-col justify-between text-left shadow-sm hover:shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
              >
                {/* Radial glow background */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(350px circle at 50% 10%, rgba(16, 185, 129, 0.02), transparent 70%)`
                  }}
                />

                {/* Top border glow indicator */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-400 to-teal-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl border border-neutral-850 bg-neutral-900/30 flex items-center justify-center text-neutral-450 group-hover:text-emerald-400 group-hover:border-emerald-500/20 transition-all duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest font-bold">
                      {solution.id}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {solution.title}
                    </h3>
                    <p className="text-xs font-mono text-neutral-450 font-bold uppercase tracking-wider">
                      {solution.tagline}
                    </p>
                    <p className="text-neutral-400 text-sm leading-relaxed pt-2">
                      {solution.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-900/80 space-y-2">
                    {solution.benefits.map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2.5 text-xs text-neutral-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <Button
                    variant="outline"
                    className="w-full justify-between border-neutral-800 bg-black/40 hover:bg-neutral-900/60 hover:text-white text-neutral-300 rounded-full px-5 py-5 text-xs group/btn"
                  >
                    <span>{solution.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-neutral-500 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </section>

      {/* 3. COMPARISON GRID (Vercel-style Capability Matrix) */}
      <section className="relative w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 py-16 md:py-28">
        
        {/* Header */}
        <div className="text-center max-w-3xl space-y-4 px-6">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Capability Matrix
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white animate-fade-in"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Compare Platform Capabilities
          </motion.h2>
        </div>

        {/* Matrix Container */}
        <div className="w-full border border-neutral-900 bg-neutral-950/40 rounded-2xl overflow-hidden shadow-xl px-6 md:px-0">
          
          {/* Desktop Comparison Table (Visible on md and larger) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-900 bg-neutral-950/80">
                  <th className="py-5 px-6 font-mono text-[11px] uppercase tracking-wider text-neutral-400 font-bold">Platform Feature</th>
                  <th className="py-5 px-6 font-mono text-[11px] uppercase tracking-wider text-neutral-400 text-center font-bold">Procurement</th>
                  <th className="py-5 px-6 font-mono text-[11px] uppercase tracking-wider text-neutral-400 text-center font-bold">Quality Mgmt</th>
                  <th className="py-5 px-6 font-mono text-[11px] uppercase tracking-wider text-neutral-400 text-center font-bold">Traceability</th>
                  <th className="py-5 px-6 font-mono text-[11px] uppercase tracking-wider text-neutral-400 text-center font-bold">Risk Prediction</th>
                </tr>
              </thead>
              <motion.tbody 
                className="divide-y divide-neutral-900"
                variants={STAGGER_CONTAINER_VARIANTS}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                {CAPABILITIES.map((row, rIdx) => (
                  <motion.tr 
                    key={rIdx} 
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    className="hover:bg-neutral-900/25 transition-colors"
                  >
                    <td className="py-4 px-6 font-medium text-white">{row.name}</td>
                    
                    <td className="py-4 px-6 text-center">
                      <div className="flex justify-center">
                        {row.procurement ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Minus className="w-3.5 h-3.5 text-neutral-700" />
                        )}
                      </div>
                    </td>
                    
                    <td className="py-4 px-6 text-center">
                      <div className="flex justify-center">
                        {row.quality ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Minus className="w-3.5 h-3.5 text-neutral-700" />
                        )}
                      </div>
                    </td>
                    
                    <td className="py-4 px-6 text-center">
                      <div className="flex justify-center">
                        {row.traceability ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Minus className="w-3.5 h-3.5 text-neutral-700" />
                        )}
                      </div>
                    </td>
                    
                    <td className="py-4 px-6 text-center">
                      <div className="flex justify-center">
                        {row.prediction ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Minus className="w-3.5 h-3.5 text-neutral-700" />
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </motion.tbody>
            </table>
          </div>

          {/* Mobile responsive selector layout (Visible on mobile screens) */}
          <div className="md:hidden p-5 space-y-6">
            <div className="flex bg-neutral-900/60 p-0.5 rounded-full border border-neutral-850">
              {SOLUTIONS.map((sol) => (
                <button
                  key={sol.id}
                  onClick={() => setSelectedMobileTab(sol.id)}
                  className={`flex-1 py-2 rounded-full text-[9px] font-bold tracking-wider uppercase transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 ${
                    selectedMobileTab === sol.id 
                      ? "bg-emerald-500/10 text-emerald-450 border border-emerald-500/15" 
                      : "text-neutral-500 hover:text-neutral-350"
                  }`}
                >
                  {sol.id === "quality" ? "Quality" : sol.id === "procurement" ? "Procure" : sol.id === "traceability" ? "Trace" : "Risk"}
                </button>
              ))}
            </div>

            <div className="space-y-3 pt-2">
              <div className="text-[10px] font-mono text-neutral-450 uppercase font-bold tracking-wider">Features included in selection:</div>
              <div className="divide-y divide-neutral-900">
                {CAPABILITIES.map((row, rIdx) => {
                  // check if capability is active for this tab
                  const isActive = 
                    selectedMobileTab === "procurement" ? row.procurement :
                    selectedMobileTab === "quality" ? row.quality :
                    selectedMobileTab === "traceability" ? row.traceability :
                    row.prediction

                  return (
                    <div key={rIdx} className="py-3 flex items-center justify-between text-xs">
                      <span className={isActive ? "text-white font-medium" : "text-neutral-500"}>
                        {row.name}
                      </span>
                      {isActive ? (
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 ml-4" />
                      ) : (
                        <Minus className="w-3.5 h-3.5 text-neutral-700 shrink-0 ml-4" />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. BENEFITS SECTION */}
      <section className="relative w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 py-16 md:py-28">
        
        {/* Header */}
        <div className="text-center max-w-3xl space-y-4 px-6">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Platform Benefits
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white animate-fade-in"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Engineered for Operations
          </motion.h2>
          <p className="text-neutral-400 text-sm md:text-base max-w-lg mx-auto">
            Reduce inspection overhead, accelerate logistics processing, and secure transaction clarity.
          </p>
        </div>

        {/* Benefits Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full px-6"
          variants={STAGGER_CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {[
            {
              title: "Objective Verification Standards",
              desc: "Replaces traditional visual inspect methods with calibrated multi-spectral metrics. Ensures that purchase contracts match actual crop quality, preventing grade discrepancies.",
              icon: ShieldCheck
            },
            {
              title: "Operational Savings & Efficiency",
              desc: "By verifying moisture content and fungal risks in seconds at check-in points, processors reduce storage re-drying costs and prevent high-moisture lot blending.",
              icon: Clock
            },
            {
              title: "Export & Compliance Auditing",
              desc: "Generates untampered quality certificates tied to physical crop batch IDs. Facilitates seamless customs declarations, organic standard logging, and global trade tracing.",
              icon: Database
            }
          ].map((benefit, index) => (
            <motion.div
              key={index}
              variants={FADE_UP_VARIANTS}
              className="group relative bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-2xl p-6 flex flex-col justify-between text-left overflow-hidden min-h-[220px] shadow-sm hover:shadow-[0_10px_40px_rgba(0,0,0,0.3)]"
            >
              {/* Top border glow bar */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg border border-neutral-855 bg-neutral-900/30 flex items-center justify-center text-neutral-450 group-hover:text-emerald-400 group-hover:border-emerald-500/15 transition-all duration-300">
                  <benefit.icon className="w-5.5 h-5.5" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-neutral-100 transition-colors">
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

      {/* 5. CUSTOMER OUTCOMES SECTION */}
      <section ref={outcomesRef} className="relative w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 py-16 md:py-28">
        
        {/* Header */}
        <div className="text-center max-w-3xl space-y-4 px-6">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Customer Outcomes
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white animate-fade-in"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Proven Enterprise Sourcing Yields
          </motion.h2>
          <p className="text-neutral-400 text-sm md:text-base max-w-lg mx-auto">
            Agricultural trading platforms and grain processors achieve quantifiable efficiency metrics using our tools.
          </p>
        </div>

        {/* Outcomes Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full text-left px-6">
          
          {/* Main Case study card (Left Col 7) */}
          <motion.div 
            className="md:col-span-7 group relative bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-3xl p-6 md:p-8 flex flex-col justify-between overflow-hidden min-h-[350px] shadow-sm hover:shadow-[0_10px_45px_rgba(0,0,0,0.3)]"
            initial={{ opacity: 0, x: -30 }}
            animate={isOutcomesInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute inset-0 bg-emerald-500/[0.01] pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

            <div className="space-y-4">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/15 text-[9px] text-emerald-400 font-mono font-bold tracking-wider">
                FEATURED OUTCOME
              </span>
              
              <h3 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                Standardizing Grain Procurement at Partner FPOs
              </h3>
              
              <div className="pl-6 border-l-2 border-emerald-500/40 my-5 text-left">
                <p className="text-neutral-250 text-sm md:text-base leading-relaxed italic">
                  "By anchoring IPhy diagnostic scanners at our regional purchase hubs, we completely eliminated visual grading disputes with FPO suppliers. Contracts are generated and settled via direct ledger logs automatically based on strict moisture profiles."
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-900/60 flex flex-wrap justify-between items-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-neutral-350">
                  <CountUp end={100} suffix="%" /> Waste & Rejections Reduction
                </span>
              </div>
              <span className="text-neutral-550 font-bold uppercase">CASE STUDY #04</span>
            </div>
          </motion.div>

          {/* Quick Metrics Stack (Right Col 5) */}
          <div className="md:col-span-5 flex flex-col gap-6 h-full justify-between">
            {[
              {
                value: 99.4,
                decimals: 1,
                suffix: "%",
                label: "Grade Accuracy Consistency",
                desc: "Lab-grade crop classification match rate across regional hubs.",
                icon: Layers
              },
              {
                value: 2.4,
                decimals: 1,
                suffix: " min",
                label: "Average Settlement Velocity",
                desc: "From physical lot spectral checkout up to digital farmer payment clearance.",
                icon: TrendingUp
              }
            ].map((outcome, idx) => (
              <motion.div
                key={idx}
                className="group relative bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-2xl p-6 flex flex-col justify-between flex-1 overflow-hidden shadow-sm hover:shadow-[0_10px_35px_rgba(0,0,0,0.3)] transition-all duration-300"
                initial={{ opacity: 0, x: 30 }}
                animate={isOutcomesInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold font-mono text-emerald-450 tracking-tight">
                      <CountUp end={outcome.value} decimals={outcome.decimals} suffix={outcome.suffix} />
                    </span>
                    <outcome.icon className="w-4.5 h-4.5 text-neutral-500 group-hover:text-emerald-400 transition-colors" />
                  </div>
                  <h4 className="text-sm font-semibold text-white group-hover:text-emerald-350 transition-colors">
                    {outcome.label}
                  </h4>
                  <p className="text-neutral-400 text-xs leading-relaxed pt-1">
                    {outcome.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </section>

      {/* 6. CTA BANNER */}
      <section className="relative w-full max-w-4xl mx-auto py-16 md:py-28 px-6">
        <motion.div 
          className="relative overflow-hidden rounded-3xl border border-neutral-900 bg-neutral-950/40 p-12 md:p-16 text-center shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          {/* Internal gradient spots */}
          <div className="absolute inset-0 bg-emerald-500/[0.015] blur-3xl rounded-full pointer-events-none" />
          
          {/* Overlapping Dot grid */}
          <div 
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, #34d399 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 text-xs font-semibold tracking-wider text-emerald-450 uppercase font-mono">
              Ready to Integrate?
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white leading-tight">
              Connect AgriQ to Your{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">
                Supply Chain
              </span>
            </h2>

            <p className="text-neutral-455 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
              Talk to our solutions engineering team today. We build custom API pathways, configure handheld scanner networks, and deploy warning alerts.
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
                Consult Solutions Engineer
                <ArrowUpRight className="w-4.5 h-4.5 text-neutral-400" />
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  )
}
