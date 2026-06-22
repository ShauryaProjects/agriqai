import SEO from "@/components/seo/SEO"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { 
  ArrowRight, 
  Leaf, 
  ShieldAlert, 
  CheckCircle2, 
  BrainCircuit, 
  BarChart3, 
  Link2, 
  Users, 
  Eye, 
  Scan,
  Sprout,
  Scale,
  Database,
  Globe,
  ChevronRight,
  ArrowUpRight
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

// Process step type for our Approach section
interface ProcessStep {
  id: string
  title: string
  icon: React.ComponentType<{ className?: string }>
  description: string
  details: string[]
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "growing",
    title: "Growing",
    icon: Sprout,
    description: "Monitoring localized parameters before harvest.",
    details: ["Microclimate data feeds", "Soil quality tracking", "Predictive harvest staging"]
  },
  {
    id: "grading",
    title: "Quality Assessment",
    icon: Scan,
    description: "Instant AI scanning of harvested crops.",
    details: ["Moisture and temperature scan", "Physical anomaly sorting", "30-second grading certificates"]
  },
  {
    id: "procurement",
    title: "Procurement",
    icon: Scale,
    description: "Streamlined, fair trade digital check-ins.",
    details: ["Moisture-linked transparent rates", "FPO digital contracts", "Fast mobile payouts"]
  },
  {
    id: "analytics",
    title: "Analytics",
    icon: BarChart3,
    description: "Aggregated intelligence on grain stocks.",
    details: ["Real-time warehouse maps", "Batch moisture distribution", "Silo quality summaries"]
  },
  {
    id: "prediction",
    title: "Risk Prediction",
    icon: ShieldAlert,
    description: "Preventing storage losses before decay sets in.",
    details: ["Mold decay forecasting", "Aflatoxin warning radar", "Automated silo ventilation alerts"]
  },
  {
    id: "market",
    title: "Market Access",
    icon: Globe,
    description: "Connecting verified supply to enterprise buyers.",
    details: ["Objective quality cert export", "Direct global broker matches", "Blockchain audit log export"]
  }
]

export default function AboutPage() {
  const [activeStep, setActiveStep] = useState<string>("growing")
  const [isHoveredCta, setIsHoveredCta] = useState(false)

  return (
    <div className="flex flex-col w-full space-y-24 md:space-y-32">
      <SEO 
        title="Let's Build Smarter Agricultural Supply Chains" 
        description="About AgriQ. Our mission is to standardize grain sourcing and diagnostics, bringing transparency, reliability, and security to growers and processors." 
        canonicalUrl="/about"
      />
      
      <section className="relative min-h-[70vh] flex flex-col justify-center items-center pt-28 pb-16 md:pt-36 md:pb-28">
        <div className="w-full max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 w-full items-center">
          
          {/* Hero Left: Copy */}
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
                About AgriQ
              </span>
            </motion.div>

            <motion.h1 
              className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tighter text-white leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Revolutionizing Agricultural{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">
                Quality Through AI
              </span>
            </motion.h1>

            <motion.p 
              className="text-neutral-400 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-xl animate-fade-in"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Building digital quality intelligence for transparent, efficient, and trustworthy agricultural supply chains. We merge physical sensors with advanced AI forecasting to bridge the trust gap.
            </motion.p>
          </div>

          {/* Hero Right: Interactive SVG Crop-Neural Network */}
          <motion.div 
            className="lg:col-span-6 w-full flex justify-center items-center relative min-h-[300px] sm:min-h-[400px]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-emerald-500/[0.03] blur-3xl rounded-full pointer-events-none" />

            <div className="w-full max-w-[450px] aspect-square relative border border-neutral-900 bg-neutral-950/40 rounded-2xl p-6 overflow-hidden">
              {/* Dot Grid overlay */}
              <div 
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{
                  backgroundImage: "radial-gradient(circle, #34d399 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />

              <svg viewBox="0 0 400 400" className="w-full h-full relative z-10 select-none">
                {/* Connecting lines */}
                <g className="stroke-neutral-800" strokeWidth="1.5">
                  <line x1="80" y1="200" x2="200" y2="200" />
                  <line x1="200" y1="200" x2="320" y2="100" />
                  <line x1="200" y1="200" x2="320" y2="300" />
                  <line x1="80" y1="200" x2="200" y2="90" />
                  <line x1="80" y1="200" x2="200" y2="310" />
                  <line x1="200" y1="90" x2="320" y2="100" />
                  <line x1="200" y1="310" x2="320" y2="300" />
                </g>

                {/* Animated Flow Lines */}
                <g className="stroke-emerald-500/40" strokeWidth="2" fill="none">
                  <motion.line 
                    x1="80" y1="200" x2="200" y2="200" 
                    strokeDasharray="6 8"
                    animate={{ strokeDashoffset: [-28, 0] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 3 }}
                  />
                  <motion.line 
                    x1="200" y1="200" x2="320" y2="100" 
                    strokeDasharray="6 8"
                    animate={{ strokeDashoffset: [-28, 0] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 3 }}
                  />
                  <motion.line 
                    x1="200" y1="200" x2="320" y2="300" 
                    strokeDasharray="6 8"
                    animate={{ strokeDashoffset: [-28, 0] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 3 }}
                  />
                  <motion.line 
                    x1="80" y1="200" x2="200" y2="90" 
                    strokeDasharray="6 8"
                    animate={{ strokeDashoffset: [-28, 0] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 3 }}
                  />
                  <motion.line 
                    x1="80" y1="200" x2="200" y2="310" 
                    strokeDasharray="6 8"
                    animate={{ strokeDashoffset: [-28, 0] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 3 }}
                  />
                </g>

                {/* Node Circles */}
                {/* Node 1: Sensor Feed (Left) */}
                <g className="group/node pointer-events-auto cursor-pointer">
                  <circle cx="80" cy="200" r="18" className="fill-neutral-950 stroke-neutral-800 group-hover/node:stroke-emerald-400 transition-colors duration-300" />
                  <motion.circle cx="80" cy="200" r="23" className="fill-none stroke-emerald-500/10" animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 2.5 }} />
                  <circle cx="80" cy="200" r="4" className="fill-emerald-400 group-hover/node:fill-emerald-300" />
                  <text x="80" y="235" textAnchor="middle" className="text-[10px] font-mono fill-neutral-500 font-bold group-hover/node:fill-neutral-300 transition-colors duration-300">SENSOR_IN</text>
                </g>

                {/* Node 2: Moisture Check (Top Mid) */}
                <g className="group/node pointer-events-auto cursor-pointer">
                  <circle cx="200" cy="90" r="18" className="fill-neutral-950 stroke-neutral-800 group-hover/node:stroke-teal-400 transition-colors duration-300" />
                  <circle cx="200" cy="90" r="4" className="fill-teal-400" />
                  <text x="200" y="125" textAnchor="middle" className="text-[10px] font-mono fill-neutral-500 font-bold group-hover/node:fill-neutral-300 transition-colors duration-300">MOISTURE_SCAN</text>
                </g>

                {/* Node 3: AgriQ Platform Core (Center) */}
                <g className="group/node pointer-events-auto cursor-pointer">
                  <circle cx="200" cy="200" r="26" className="fill-neutral-950 stroke-emerald-500/40 group-hover/node:stroke-emerald-400 transition-colors duration-300" />
                  <circle cx="200" cy="200" r="8" className="fill-emerald-400 animate-pulse" />
                  <text x="200" y="165" textAnchor="middle" className="text-[10px] font-mono fill-emerald-400 font-extrabold tracking-wider">AGRIQ_CORE</text>
                </g>

                {/* Node 4: Microclimate (Bottom Mid) */}
                <g className="group/node pointer-events-auto cursor-pointer">
                  <circle cx="200" cy="310" r="18" className="fill-neutral-950 stroke-neutral-800 group-hover/node:stroke-teal-400 transition-colors duration-300" />
                  <circle cx="200" cy="310" r="4" className="fill-teal-400" />
                  <text x="200" y="345" textAnchor="middle" className="text-[10px] font-mono fill-neutral-500 font-bold group-hover/node:fill-neutral-300 transition-colors duration-300">CLIMATE_DAT</text>
                </g>

                {/* Node 5: Risk prediction (Top Right) */}
                <g className="group/node pointer-events-auto cursor-pointer">
                  <circle cx="320" cy="100" r="18" className="fill-neutral-950 stroke-neutral-800 group-hover/node:stroke-emerald-400 transition-colors duration-300" />
                  <circle cx="320" cy="100" r="4" className="fill-emerald-400" />
                  <text x="320" y="135" textAnchor="middle" className="text-[10px] font-mono fill-neutral-500 font-bold group-hover/node:fill-neutral-300 transition-colors duration-300">RISK_RADAR</text>
                </g>

                {/* Node 6: Broker Payouts (Bottom Right) */}
                <g className="group/node pointer-events-auto cursor-pointer">
                  <circle cx="320" cy="300" r="18" className="fill-neutral-950 stroke-neutral-800 group-hover/node:stroke-emerald-400 transition-colors duration-300" />
                  <circle cx="320" cy="300" r="4" className="fill-emerald-400" />
                  <text x="320" y="335" textAnchor="middle" className="text-[10px] font-mono fill-neutral-500 font-bold group-hover/node:fill-neutral-300 transition-colors duration-300">LEDGER_PAY</text>
                </g>
              </svg>

              {/* Status Banner */}
              <div className="absolute bottom-3 left-3 right-3 bg-neutral-950/80 border border-neutral-900 rounded-lg p-2 flex items-center justify-between text-[9px] font-mono text-neutral-400">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  SYSTEM: ONLINE
                </span>
                <span>MODEL CONFIDENCE: 99.4%</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>

      {/* 2. MISSION SECTION */}
      <section className="relative w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 py-16 md:py-28">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl space-y-4 px-6">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Corporate Mission
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Fostering Trust in{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-350">
              Agricultural Supply Lines
            </span>
          </motion.h2>
        </div>

        {/* Large Statement Block */}
        <motion.div 
          className="relative w-full border border-neutral-900 bg-neutral-950/30 rounded-2xl p-8 md:p-12 text-center text-lg md:text-xl font-normal leading-relaxed text-neutral-250 max-w-4xl px-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute -top-[1px] left-[50%] -translate-x-[50%] w-[120px] h-[1px] bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent" />
          <p>
            "We are committed to building digital quality intelligence that ensures transparent, efficient, and trustworthy agricultural supply chains. By replacing subjective testing with verifiable data, we empower farmers, stabilize trading, and secure food lines."
          </p>
        </motion.div>

        {/* 5 Focus cards */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 w-full px-6"
          variants={STAGGER_CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {[
            { 
              title: "Quality", 
              desc: "Deploying scientific metrics to analyze and grade grain characteristics objectively.", 
              icon: AwardIcon 
            },
            { 
              title: "Transparency", 
              desc: "Anchoring immutable quality data for every lot to build absolute trade trust.", 
              icon: Eye 
            },
            { 
              title: "Fair Trade", 
              desc: "Unifying buyer and producer expectations with a shared digital standard.", 
              icon: Scale 
            },
            { 
              title: "Farmer Empowerment", 
              desc: "Eliminating arbitrary rejections and rewarding premium crop quality.", 
              icon: Users 
            },
            { 
              title: "Data-Driven Agriculture", 
              desc: "Turning field and storage telemetry into dynamic risk and shelf-life forecasts.", 
              icon: Database 
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={FADE_UP_VARIANTS}
              className="group relative bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between overflow-hidden min-h-[200px] text-left shadow-sm hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
            >
              {/* Top accent line on hover */}
              <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Subtle background radial glow on hover */}
              <span className="absolute inset-0 bg-emerald-500/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="flex flex-col space-y-3 relative z-10">
                <div className="w-9 h-9 rounded-lg border border-neutral-850 bg-neutral-900/30 flex items-center justify-center text-neutral-450 group-hover:text-emerald-400 group-hover:border-emerald-500/20 transition-all duration-300">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold text-white group-hover:text-neutral-100 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </section>

      {/* 3. TECHNOLOGY PILLARS */}
      <section className="relative w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 py-16 md:py-28">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl space-y-4 px-6">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Platform Core
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Our Technology Pillars
          </motion.h2>
          <p className="text-neutral-400 text-sm md:text-base max-w-xl mx-auto">
            AgriQ combines deep learning with fields-to-ledger pipelines to digitize agricultural grade verification.
          </p>
        </div>

        {/* 4 Premium cards in 2x2 grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full px-6">
          {[
            {
              title: "Artificial Intelligence",
              subtitle: "Deep Neural Classification",
              desc: "Our localized models ingest multi-wavelength spectroscopic feeds to determine chemical and toxin traces (such as aflatoxins) in grains with lab-grade validation, directly in the field.",
              icon: BrainCircuit,
              features: ["Aflatoxin limit prediction", "Biochemical grain profiling", "Automated density assessments"],
              accent: "from-emerald-500/20 to-teal-500/20"
            },
            {
              title: "Computer Vision",
              subtitle: "Macro Kernel Identification",
              desc: "Proprietary neural vision analyzes high-resolution physical scans of grain layers to count broken kernels, identify foreign matter, classify sizing, and calculate grain distributions instantly.",
              icon: Scan,
              features: ["Real-time defect segmentation", "Uniform color sorting", "Capacitive surface analytics"],
              accent: "from-teal-500/20 to-emerald-500/20"
            },
            {
              title: "Quality Analytics",
              subtitle: "Enterprise Procurement Dashboards",
              desc: "Unifying dispersed collection data. Buyers track incoming moisture profiles, batch grades, FPO supplier trends, and geographical quality maps from a single console.",
              icon: BarChart3,
              features: ["Geographical quality mapping", "Dynamic price matching logs", "Supply consistency telemetry"],
              accent: "from-emerald-500/20 to-teal-500/20"
            },
            {
              title: "Traceability Systems",
              subtitle: "Immutable Quality Ledger",
              desc: "Every sample scan generates a unique cryptographic certificate anchored to the batch on-chain. Quality grades remain auditable and untampered from farm-gate to port of dispatch.",
              icon: Link2,
              features: ["Cryptographic grade seals", "Supply path node linkage", "Auditable exporter reporting"],
              accent: "from-teal-500/20 to-emerald-500/20"
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              className="group relative bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-2xl p-6 md:p-8 transition-all duration-300 overflow-hidden flex flex-col justify-between text-left shadow-sm hover:shadow-[0_10px_40px_rgba(0,0,0,0.3)]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Radial gradient background follow */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(400px circle at 50% 50%, rgba(16, 185, 129, 0.03), transparent 80%)`
                }}
              />

              {/* Top light glow bar */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl border border-neutral-800 bg-neutral-900/40 flex items-center justify-center text-neutral-450 group-hover:text-emerald-400 group-hover:border-emerald-500/30 transition-all duration-300">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500 font-bold group-hover:text-neutral-400 transition-colors">
                    {item.subtitle}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-350 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>

              {/* Feature bullet list */}
              <div className="mt-6 pt-6 border-t border-neutral-900/80 relative z-10 flex flex-wrap gap-2">
                {item.features.map((feat, fIdx) => (
                  <span 
                    key={fIdx}
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-neutral-900/40 border border-neutral-850 text-[10px] font-medium text-neutral-450 group-hover:border-emerald-500/10 group-hover:text-neutral-350 transition-all"
                  >
                    <span className="w-1 h-1 rounded-full bg-emerald-500/60 group-hover:bg-emerald-400" />
                    {feat}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </section>

      {/* 4. OUR APPROACH SECTION */}
      <section className="relative w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 py-16 md:py-28">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl space-y-4 px-6">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Process Map
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Our Sourcing Approach
          </motion.h2>
          <p className="text-neutral-400 text-sm md:text-base max-w-xl mx-auto">
            From initial grain cultivation up to the export market, our pipeline secures quality checks at every transaction node.
          </p>
        </div>

        {/* Process Timeline Flow */}
        <div className="w-full border border-neutral-900 bg-neutral-950/20 rounded-2xl p-6 md:p-8 overflow-hidden relative">
          
          {/* SVG Connector Line (Desktop) */}
          <div className="hidden lg:block absolute left-12 right-12 top-14 h-[2px] bg-neutral-900 overflow-hidden pointer-events-none">
            <motion.div 
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 w-[50%]"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            />
          </div>

          {/* Desktop flow structure */}
          <div className="hidden lg:grid grid-cols-6 gap-4 relative z-10">
            {PROCESS_STEPS.map((step, idx) => {
              const StepIcon = step.icon
              const isSelected = activeStep === step.id
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`flex flex-col items-center text-center space-y-3 cursor-pointer group focus:outline-none`}
                >
                  <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                     isSelected 
                      ? "bg-emerald-500/10 border-emerald-400 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.25)]" 
                      : "bg-neutral-950 border-neutral-850 text-neutral-500 group-hover:border-neutral-700 group-hover:text-neutral-350"
                  }`}>
                    <StepIcon className="w-5.5 h-5.5" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-neutral-500 font-bold block uppercase tracking-wider">Step {idx + 1}</span>
                    <span className={`text-xs font-bold transition-colors ${
                      isSelected ? "text-emerald-400" : "text-neutral-300"
                    }`}>
                      {step.title}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Mobile vertical flow timeline */}
          <div className="lg:hidden flex flex-col space-y-6 relative z-10 text-left">
            <div className="absolute left-[22px] top-[10px] bottom-[10px] w-0.5 bg-neutral-900" />
            
            {PROCESS_STEPS.map((step, idx) => {
              const StepIcon = step.icon
              const isSelected = activeStep === step.id
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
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
                    
                    {/* Expand details for mobile inline */}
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
                              <span key={dIdx} className="px-2 py-0.5 rounded-md bg-neutral-900 border border-neutral-850 text-[9px] text-neutral-455 font-mono">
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

          {/* Desktop details card below timeline */}
          <div className="hidden lg:block mt-8 pt-6 border-t border-neutral-900 text-left">
            <AnimatePresence mode="wait">
              {PROCESS_STEPS.map((step) => {
                if (step.id !== activeStep) return null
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
                        Active Node Inspection: {step.title}
                      </div>
                      <h3 className="text-xl font-bold text-white">
                        {step.title}
                      </h3>
                      <p className="text-neutral-400 text-sm leading-relaxed max-w-2xl">
                        {step.description}
                      </p>
                    </div>
                    <div className="md:col-span-4 flex flex-col space-y-2">
                      <div className="text-[9px] font-mono text-neutral-500 font-bold uppercase mb-1">Telemetry Outputs</div>
                      {step.details.map((detail, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-950 border border-neutral-900 text-xs font-mono text-neutral-350">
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

      {/* 5. IMPACT SECTION */}
      <section className="relative w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 py-16 md:py-28">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl space-y-4 px-6">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Proven Performance
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Platform Impact Metrics
          </motion.h2>
        </div>

        {/* 6 columns statistics grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full px-6">
          {[
            {
              label: "Grading Accuracy",
              end: 99.4,
              decimals: 1,
              suffix: "%",
              icon: AwardIcon,
              desc: "Model rating consistency versus standard laboratory tests."
            },
            {
              label: "Rejections Reduction",
              end: 100,
              decimals: 0,
              suffix: "%",
              icon: Leaf,
              desc: "Post-harvest rejections and moisture spoilage eliminated."
            },
            {
              label: "Price Realisation",
              end: 16,
              decimals: 0,
              suffix: "% Increase",
              icon: Scale,
              desc: "Better price margins captured by growers utilizing digital grading."
            },
            {
              label: "Registered Farmers",
              end: 1500,
              decimals: 0,
              suffix: "+",
              icon: Users,
              desc: "Empowered smallholders registered on our direct-pay ledger."
            },
            {
              label: "Procurement Volume",
              end: 55,
              decimals: 0,
              suffix: "% Increase",
              icon: BarChart3,
              desc: "Average sourcing volume growth across regional FPO centers."
            },
            {
              label: "States Covered",
              end: 10,
              decimals: 0,
              suffix: "+",
              icon: Globe,
              desc: "Active logistics, warehousing, and testing centers nationwide."
            }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="group relative bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between overflow-hidden min-h-[220px] text-left shadow-sm hover:shadow-[0_10px_40px_rgba(0,0,0,0.3)]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              {/* Top border animation */}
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
        </div>

      </section>

      {/* 6. COMPANY JOURNEY TIMELINE */}
      <section className="relative w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 py-16 md:py-28">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl space-y-4 px-6">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Our History
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            The Journey of AgriQ
          </motion.h2>
          <p className="text-neutral-400 text-sm md:text-base max-w-xl mx-auto">
            From research foundations to a unified digital quality intelligence network.
          </p>
        </div>

        {/* Timeline Stack */}
        <div className="relative w-full max-w-4xl mx-auto py-8 text-left px-6">
          
          {/* Vertical central timeline line */}
          <div className="absolute left-6 md:left-[50%] -translate-x-[50%] top-0 bottom-0 w-[2px] bg-neutral-900 pointer-events-none">
            {/* Pulsing indicator light at current year */}
            <div className="absolute bottom-0 -left-[5px] w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]" />
          </div>

          <div className="space-y-16">
            {[
              {
                year: "2022",
                title: "Foundations & Algorithm Design",
                desc: "AgriQ was incorporated with a mission to eliminate manual grading inaccuracies. Partnered with regional universities, our research team developed initial deep neural networks analyzing spectroscopic moisture profiles of wheat and maize grains.",
                milestones: ["Initial seed round funding", "R&D laboratory establishment", "Patents filed for spectral decay prediction"]
              },
              {
                year: "2023",
                title: "Launch of IPhy Scanner",
                desc: "We deployed our first handheld diagnostic hardware device, the IPhy scanner. Testing crop lots in under 30 seconds directly at the farm-gate, the scanner successfully reduced warehouse sample sorting backlogs.",
                milestones: ["15,000 grain lots scanned", "First 3 regional warehouse partnerships", "98% grain categorization consistency reached"]
              },
              {
                year: "2024",
                title: "AflaPredict & AgriQ Procure",
                desc: "To protect harvests against moisture damage, we launched AflaPredict mold warnings alongside AgriQ Procure. AgriQ Procure integrates a transaction ledger linking crop test certificates directly to digital contracts and payout rails.",
                milestones: ["Launched weather-sensor mold forecasting", "Procurement platform processed $5M in grain trades", "50,000 smallholders registered"]
              },
              {
                year: "2025",
                title: "Unified Platform Integration",
                desc: "We scaled our platform into a unified dashboard connecting multi-silo moisture maps, ledger payout histories, and hazard forecasts, forming a complete digital quality intelligence suite for agri-enterprises.",
                milestones: ["$14M+ in enterprise sourcing savings verified", "Active presence in 150 FPOs", "99.4% prediction accuracy model released"]
              }
            ].map((journey, jIdx) => {
              const isEven = jIdx % 2 === 0
              return (
                <div key={journey.year} className="relative flex flex-col md:flex-row w-full items-stretch">
                  
                  {/* Left Spacer (Desktop) / Left column content */}
                  <div className={`w-full md:w-[50%] flex items-center ${isEven ? "md:justify-end md:pr-12" : "md:order-2 md:pl-12"} pl-12 md:pl-0`}>
                    <motion.div 
                      className="w-full bg-neutral-950/40 border border-neutral-900 rounded-2xl p-6 relative hover:border-emerald-500/20 transition-all duration-300"
                      initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {/* Alternating layout card tip direction pointers */}
                      <span className={`hidden md:block absolute top-[50%] -translate-y-[50%] w-3 h-3 bg-neutral-950 border-t border-l border-neutral-900 rotate-45 ${
                        isEven ? "-right-[7px] border-r-0 border-t-0" : "-left-[7px] border-l-0 border-b-0"
                      }`} />

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-extrabold text-emerald-400 font-mono tracking-tight">{journey.year}</span>
                          <span className="inline-flex px-2 py-0.5 rounded bg-neutral-900 border border-neutral-850 text-[9px] text-neutral-450 uppercase font-mono font-bold tracking-wider">Milestone</span>
                        </div>
                        
                        <div className="space-y-2">
                          <h4 className="text-base md:text-lg font-bold text-white">{journey.title}</h4>
                          <p className="text-neutral-400 text-xs md:text-sm leading-relaxed">{journey.desc}</p>
                        </div>

                        <div className="pt-2 border-t border-neutral-900/80 space-y-1.5">
                          {journey.milestones.map((mil, mIdx) => (
                            <div key={mIdx} className="flex items-center gap-2 text-[10px] md:text-xs font-mono text-neutral-350">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
                              <span>{mil}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Node Pin Marker */}
                  <div className="absolute left-6 md:left-[50%] -translate-x-[50%] top-1/2 -translate-y-1/2 z-10">
                    <motion.div 
                      className="w-4.5 h-4.5 rounded-full border-2 border-neutral-800 bg-neutral-950 flex items-center justify-center cursor-pointer hover:border-emerald-500 transition-colors"
                      whileHover={{ scale: 1.25 }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    </motion.div>
                  </div>

                  {/* Right Spacer (Desktop) / Left column spacer */}
                  <div className="hidden md:block w-[50%]" />

                </div>
              )
            })}
          </div>

        </div>

      </section>

      {/* 6.5. TEAM SECTION */}
      <section className="relative w-full max-w-5xl mx-auto flex flex-col items-center space-y-12 py-16 md:py-28">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl space-y-4 px-6">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Our Team
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Driving Agri-Innovation
          </motion.h2>
          <p className="text-neutral-400 text-sm md:text-base max-w-xl mx-auto">
            A passionate blend of agriculturists and technologists solving real-world challenges in the agri-supply chain.
          </p>
        </div>

        {/* Team Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full text-left px-6"
          variants={STAGGER_CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          
          {/* Co-Founders Card */}
          <motion.div 
            variants={FADE_UP_VARIANTS}
            whileHover={{ y: -4 }}
            className="col-span-1 sm:col-span-2 bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-3xl p-6 md:p-8 flex flex-col justify-between min-h-[300px] relative overflow-hidden group transition-all duration-300 shadow-sm hover:shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="space-y-4">
              <span className="inline-flex px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/15 text-[9px] text-emerald-455 uppercase font-mono font-bold tracking-wider">Leadership</span>
              <h3 className="text-xl font-bold text-white">Co-Founders</h3>
              <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed">
                <strong>Shaifali Beri</strong> & <strong>Shefalika Sharma</strong> bring over two decades of expertise in agri-business, finance, and product strategy. Shaifali leads business development with deep agri-domain knowledge, while Shefalika steers product development and strategy, ensuring solutions stay rooted in agricultural realities.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-900/60 flex justify-between items-center text-[10px] font-mono text-neutral-500">
              <span>Roots: GB Pant Agri University & Symbiosis</span>
              <span className="text-emerald-400">Co-Founders</span>
            </div>
          </motion.div>

          {/* AI & ML Models Card */}
          <motion.div 
            variants={FADE_UP_VARIANTS}
            whileHover={{ y: -4 }}
            className="bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-3xl p-6 flex flex-col justify-between min-h-[300px] relative overflow-hidden group transition-all duration-300 shadow-sm hover:shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="space-y-4">
              <span className="inline-flex px-2 py-0.5 rounded bg-neutral-900 border border-neutral-850 text-[9px] text-neutral-450 uppercase font-mono font-bold tracking-wider">AI / ML</span>
              <h3 className="text-lg font-bold text-white">AI & Machine Learning</h3>
              <p className="text-neutral-455 text-xs leading-relaxed">
                <strong>Rohit Kumar Singh</strong> & <strong>Prajyot Mainkar</strong> drive our advanced computer vision, imaging analysis, and deep neural network models, translating spectral signatures into precise quality grades.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-900/60 text-[10px] font-mono text-neutral-500">
              Roots: BITS Pilani & Premier labs
            </div>
          </motion.div>

          {/* Solutions & Tech Architecture Card */}
          <motion.div 
            variants={FADE_UP_VARIANTS}
            whileHover={{ y: -4 }}
            className="bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-3xl p-6 flex flex-col justify-between min-h-[300px] relative overflow-hidden group transition-all duration-300 shadow-sm hover:shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="space-y-4">
              <span className="inline-flex px-2 py-0.5 rounded bg-neutral-900 border border-neutral-850 text-[9px] text-neutral-450 uppercase font-mono font-bold tracking-wider">Engineering</span>
              <h3 className="text-lg font-bold text-white">Software Architecture</h3>
              <p className="text-neutral-455 text-xs leading-relaxed">
                Steered by <strong>Hemanth Alakki</strong> (Solution Architect), along with <strong>Arvind Shukla</strong> & <strong>Kuldeep Kumar</strong> (Backend & Database) and <strong>Abhishek Singh</strong> (Frontend). They build secure, transaction-linked ledgers and scaling dashboard APIs.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-900/60 text-[10px] font-mono text-neutral-500">
              Roots: MVJ College of Engineering
            </div>
          </motion.div>

          {/* Hardware Innovators Card */}
          <motion.div 
            variants={FADE_UP_VARIANTS}
            whileHover={{ y: -4 }}
            className="bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-3xl p-6 flex flex-col justify-between min-h-[300px] relative overflow-hidden group transition-all duration-300 shadow-sm hover:shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="space-y-4">
              <span className="inline-flex px-2 py-0.5 rounded bg-neutral-900 border border-neutral-850 text-[9px] text-neutral-450 uppercase font-mono font-bold tracking-wider">Hardware</span>
              <h3 className="text-lg font-bold text-white">Hardware & Firmware</h3>
              <p className="text-neutral-455 text-xs leading-relaxed">
                <strong>Ayush Jain</strong> & <strong>Hitesh Rohilla</strong> engineer our portable IPhy diagnostic testing hardware, sensor integrations, and firmware systems in an ISO-certified laboratory.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-900/60 text-[10px] font-mono text-neutral-500">
              ISO-Certified Design Lab
            </div>
          </motion.div>

          {/* UX & Design Card */}
          <motion.div 
            variants={FADE_UP_VARIANTS}
            whileHover={{ y: -4 }}
            className="bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-3xl p-6 flex flex-col justify-between min-h-[300px] relative overflow-hidden group transition-all duration-300 shadow-sm hover:shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="space-y-4">
              <span className="inline-flex px-2 py-0.5 rounded bg-neutral-900 border border-neutral-850 text-[9px] text-neutral-450 uppercase font-mono font-bold tracking-wider">Design</span>
              <h3 className="text-lg font-bold text-white">Product UX & Design</h3>
              <p className="text-neutral-455 text-xs leading-relaxed">
                Design duo <strong>Upesh Mahadeva</strong> & <strong>Samir Roy</strong> shape our premium visual experiences and user journeys, ensuring extreme simplicity and usability for farmers and FPO managers alike.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-900/60 text-[10px] font-mono text-neutral-500">
              Design Systems & Usability
            </div>
          </motion.div>

        </motion.div>
      </section>

      {/* 7. CTA SECTION */}
      <section className="relative w-full max-w-4xl mx-auto py-16 md:py-28">
        <motion.div 
          className="relative overflow-hidden rounded-3xl border border-neutral-900 bg-neutral-950/40 p-12 md:p-16 text-center shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          {/* Internal Glowing spots */}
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
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 text-xs font-semibold tracking-wider text-emerald-400 uppercase font-mono">
              Enterprise Partnerships
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white leading-tight">
              Partner with{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">
                AgriQ
              </span>
            </h2>

            <p className="text-neutral-450 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
              Connect our AI models, spectral scanning hardware, and forecasting API to your procurement supply chain.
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
                Contact Us
                <ArrowUpRight className="w-4.5 h-4.5 text-neutral-400" />
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  )
}

// Custom local wrapper for Award to avoid lucide imports matching AwardIcon name conflicts
function AwardIcon(props: React.SVGProps<SVGSVGElement>) {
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
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  )
}
