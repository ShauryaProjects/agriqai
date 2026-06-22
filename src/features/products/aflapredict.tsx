import SEO from "@/components/seo/SEO"
import { useState, useEffect, useRef } from "react"
import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { 
  ArrowRight, 
  ArrowUpRight, 
  Zap, 
  Thermometer, 
  Droplets, 
  ShieldAlert, 
  Clock, 
  Database, 
  Layers, 
  Globe, 
  Sparkles, 
  AlertTriangle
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

// ScrollParallax helper component
function ScrollParallax({ children, yRange = [15, -15] }: { children: React.ReactNode, yRange?: [number, number] }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  const y = useTransform(scrollYProgress, [0, 1], yRange)
  return (
    <div ref={ref} className="w-full h-full">
      <motion.div style={{ y }} className="w-full h-full">
        {children}
      </motion.div>
    </div>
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

interface SiloTelemetry {
  id: string
  name: string
  temp: string
  humidity: string
  decayIndex: number
  status: "OPTIMAL" | "WARNING" | "CRITICAL"
  color: string
  siloClass: string
  alertMsg: string
}

const SILO_DATA: Record<string, SiloTelemetry> = {
  delhi: {
    id: "delhi",
    name: "Delhi Complex Silo A",
    temp: "21.5°C",
    humidity: "42.3%",
    decayIndex: 2.4,
    status: "OPTIMAL",
    color: "text-emerald-400",
    siloClass: "border-neutral-900 hover:border-emerald-500/30 bg-neutral-900/10",
    alertMsg: "Ambient conditions stable. Aeration systems in standby mode."
  },
  punjab: {
    id: "punjab",
    name: "Punjab Hub Silo B",
    temp: "22.1°C",
    humidity: "44.8%",
    decayIndex: 4.8,
    status: "OPTIMAL",
    color: "text-emerald-400",
    siloClass: "border-neutral-900 hover:border-emerald-500/30 bg-neutral-900/10",
    alertMsg: "Ambient conditions stable. Aeration systems in standby mode."
  },
  mumbai: {
    id: "mumbai",
    name: "Mumbai Port Transit Silo C",
    temp: "27.8°C",
    humidity: "62.5%",
    decayIndex: 45.2,
    status: "WARNING",
    color: "text-amber-400",
    siloClass: "border-amber-500/20 hover:border-amber-400 bg-amber-500/5",
    alertMsg: "Relative humidity elevated. Dispatched low-intensity aeration cycle."
  },
  kolkata: {
    id: "kolkata",
    name: "Kolkata Storage Silo D",
    temp: "31.2°C",
    humidity: "74.8%",
    decayIndex: 82.6,
    status: "CRITICAL",
    color: "text-red-400",
    siloClass: "border-red-500/40 hover:border-red-400 bg-red-500/5 shadow-[0_0_15px_rgba(239,68,68,0.1)]",
    alertMsg: "Fungal decay risk limit exceeded. Automatic high-velocity aeration activated."
  }
}

export default function AflaPredictPage() {
  const [activeSiloKey, setActiveSiloKey] = useState<string>("delhi")
  const [activeWorkflowIndex, setActiveWorkflowIndex] = useState<number>(0)
  const [isHoveredCta, setIsHoveredCta] = useState(false)

  return (
    <div className="flex flex-col w-full">
      <SEO 
        title="AflaPredict Silo Risk Early Warning AI" 
        description="Proactively forecast bulk grain storage biological decay and mold risk. Ingest IoT sensor telemetry and automate aeration ventilation dispatch to secure inventory." 
        canonicalUrl="/products/aflapredict"
      />
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[70vh] flex flex-col justify-center items-center pt-28 pb-16 md:pt-36 md:pb-28 overflow-hidden border-b border-neutral-900/60">
        
        {/* Subtle grid background */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Glow backdrop */}
        <div className="absolute top-[-10%] left-[50%] -translate-x-[50%] w-[700px] h-[450px] rounded-full bg-emerald-500/[0.03] blur-[110px] pointer-events-none" />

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
              Predictive safety AI <Sparkles className="w-3 h-3 text-emerald-400" />
            </span>
          </motion.div>

          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Predict Risks Before{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">
              They Become Losses
            </span>
          </motion.h1>

          <motion.p 
            className="text-neutral-400 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            AI-driven contamination and crop decay forecasting. Monitor storage microclimate parameters and automate warehouse aeration systems to secure inventory lifespan.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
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
              Consult AI Engineer
              <ArrowUpRight className="w-4.5 h-4.5 text-neutral-400" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 2. OVERVIEW SECTION */}
      <section className="relative w-full max-w-5xl mx-auto py-16 md:py-28 flex flex-col items-center space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Overview
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold tracking-tight text-white"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Anticipate Contamination Weeks in Advance
          </motion.h2>
        </div>

        {/* Info card */}
        <motion.div 
          className="relative w-full border border-neutral-900 bg-neutral-950/30 rounded-2xl p-8 md:p-12 text-left space-y-6 max-w-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500" />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-4">
              <h3 className="text-2xl font-bold text-white leading-tight">
                Microclimate Mold Index Forecasting
              </h3>
              <p className="text-neutral-450 text-sm md:text-base leading-relaxed">
                By integrating real-time storage ambient readings (internal silo heat, relative moisture levels, localized pressure sensors) with ambient regional weather forecasts, AflaPredict models the biological growth curves of mold fungi. It flags hot spots in grain silos weeks before physical discoloration or odor occurs.
              </p>
            </div>
            <div className="md:col-span-4 bg-neutral-900/30 border border-neutral-900 rounded-xl p-5 space-y-3 font-mono text-xs text-neutral-450">
              <div className="text-[10px] text-neutral-500 font-bold uppercase font-mono">Prediction Parameters</div>
              <div className="flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Internal Temperature spreads</span>
              </div>
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Relative Silo Humidity index</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-450 shrink-0" />
                <span>7-Day ambient weather trends</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. PREDICTION ENGINE WORKFLOW */}
      <section className="relative w-full max-w-5xl mx-auto py-16 md:py-28 flex flex-col items-center space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            AI Engine Workflow
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold tracking-tight text-white"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            The Prediction Engine Pipeline
          </motion.h2>
        </div>

        {/* Interactive workflow container */}
        <div className="w-full border border-neutral-900 bg-neutral-950/20 rounded-2xl p-6 md:p-8 overflow-hidden relative text-left">
          
          {/* Connecting line (Desktop) */}
          <div className="hidden lg:block absolute left-12 right-12 top-[60px] h-[2px] bg-neutral-900 overflow-hidden pointer-events-none">
            <motion.div 
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 w-[60%]"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative z-10">
            {[
              {
                title: "1. Telemetry Ingestion",
                desc: "Ingests real-time temperature, humidity, and barometric pressure feeds from sensor nodes embedded in silo structures.",
                features: ["Silo sensor node sync", "Ambient weather logs", "Bluetooth / Wi-Fi dispatch"]
              },
              {
                title: "2. Parameter Mapping",
                desc: "Maps raw readings against historical grain characteristics, moisture levels, and crop lots storage history logs.",
                features: ["Lot quality parameters matching", "Historic moisture drift maps", "Batch classification logs"]
              },
              {
                title: "3. CNN Decay Modeling",
                desc: "Custom neural networks forecast mold mold decay indexing, projecting hazard curves for the upcoming 7 days.",
                features: ["Decay index spline forecast", "Aflatoxin danger limits audit", "Optimal zone threshold checks"]
              },
              {
                title: "4. Aeration Dispatch",
                desc: "Dispatches warnings to mobile check consoles and triggers automatic aeration fan cycles to adjust temperature.",
                features: ["Silo warning SMS dispatch", "Automated ventilation triggers", "SLA compliance audit logs"]
              }
            ].map((step, idx) => (
              <div 
                key={idx}
                className="group relative bg-neutral-950/60 border border-neutral-900/60 rounded-xl p-5 hover:border-emerald-500/20 transition-all duration-300 flex flex-col justify-between min-h-[220px]"
                onMouseEnter={() => setActiveWorkflowIndex(idx)}
              >
                <div className="space-y-3">
                  <span className={`text-[10px] font-mono font-bold uppercase ${activeWorkflowIndex === idx ? "text-emerald-450" : "text-neutral-500"}`}>
                    STAGE {idx + 1}
                  </span>
                  <h4 className="text-sm font-bold text-white group-hover:text-emerald-350 transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-neutral-400 text-xs leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-900/60 space-y-1 text-[9px] font-mono text-neutral-500 group-hover:text-neutral-450">
                  {step.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-emerald-500/60" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>

      </section>

      {/* 4. RISK DASHBOARD MOCKUP */}
      <section className="relative w-full max-w-5xl mx-auto py-16 md:py-28 flex flex-col items-center space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Risk Radar console
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold tracking-tight text-white animate-fade-in"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Silo Monitoring Dashboard
          </motion.h2>
          <p className="text-neutral-400 text-sm md:text-base max-w-lg mx-auto">
            Interact with the storage complexes below to inspect localized telemetry and warning forecast paths.
          </p>
        </div>

        {/* Dashboard Box */}
        <ScrollParallax yRange={[15, -15]}>
          <div className="w-full border border-neutral-900 bg-neutral-950/80 rounded-2xl p-6 shadow-xl flex flex-col lg:flex-row gap-6 text-left min-h-[460px]">
          
          {/* Left: Silo Heatmap Grid (Col 5) */}
          <div className="lg:w-[40%] flex flex-col justify-between space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-mono text-neutral-450 font-bold uppercase tracking-wider block">Storage Complexes</span>
              <span className="text-[9px] font-mono text-neutral-600 block">SELECT CELL TO RETRIEVE TELEMETRY</span>
            </div>

            {/* Heatmap Grid */}
            <div className="grid grid-cols-2 gap-4 flex-1 items-center py-4">
              {Object.keys(SILO_DATA).map((key) => {
                const silo = SILO_DATA[key]
                const isActive = activeSiloKey === key
                return (
                  <motion.button
                    key={silo.id}
                    onClick={() => setActiveSiloKey(silo.id)}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    aria-label={`Select ${silo.name} telemetry data`}
                    aria-selected={isActive}
                    role="tab"
                    className={`relative rounded-xl border p-5 text-left flex flex-col justify-between min-h-[110px] cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 focus-visible:border-emerald-500 ${silo.siloClass} ${
                      isActive ? "ring-1 ring-emerald-500/30 border-emerald-500/40 shadow-sm" : ""
                    }`}
                  >
                    <div className="flex justify-between items-start w-full">
                      <span className="text-[10px] font-mono font-bold text-white capitalize">{silo.id}</span>
                      <span className={`w-2 h-2 rounded-full ${
                        silo.status === "OPTIMAL" ? "bg-emerald-500" : silo.status === "WARNING" ? "bg-amber-500" : "bg-red-500 animate-ping"
                      }`} />
                    </div>
                    
                    <div className="mt-4">
                      <div className="text-[9px] font-mono text-neutral-500 font-bold uppercase">Decay Index</div>
                      <div className={`text-base font-bold font-mono ${silo.color}`}>{silo.decayIndex}%</div>
                    </div>
                  </motion.button>
                )
              })}
            </div>

            {/* Active warning box */}
            <div className="bg-neutral-900/30 border border-neutral-900 rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-white uppercase">
                <AlertTriangle className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                <span>Silo Event Dispatcher</span>
              </div>
              <p className="text-[10px] font-mono text-neutral-450 leading-relaxed">
                {SILO_DATA[activeSiloKey].alertMsg}
              </p>
            </div>
          </div>

          {/* Right: Detailed Telemetry and Spline Curve (Col 7) */}
          <div className="lg:w-[60%] border border-neutral-900 bg-neutral-900/10 rounded-xl p-6 flex flex-col justify-between">
            
            {/* Header info */}
            <div className="flex justify-between items-start border-b border-neutral-900/60 pb-3 mb-4">
              <div>
                <span className="text-xs font-mono font-bold text-white block">{SILO_DATA[activeSiloKey].name}</span>
                <span className="text-[9px] font-mono text-neutral-500">LIVE FEED CHANNEL #AQ-RADAR-{activeSiloKey.toUpperCase()}</span>
              </div>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                SILO_DATA[activeSiloKey].status === "OPTIMAL" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/15" :
                SILO_DATA[activeSiloKey].status === "WARNING" ? "bg-amber-500/10 text-amber-400 border border-amber-500/15" :
                "bg-red-500/10 text-red-400 border border-red-500/15"
              }`}>
                {SILO_DATA[activeSiloKey].status}
              </span>
            </div>

            {/* Raw Parameter Indicators */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              {[
                { label: "Silo Temp", val: SILO_DATA[activeSiloKey].temp, icon: Thermometer, color: "text-white" },
                { label: "Relative Humidity", val: SILO_DATA[activeSiloKey].humidity, icon: Droplets, color: "text-white" },
                { label: "Biological Decay Index", val: `${SILO_DATA[activeSiloKey].decayIndex}%`, icon: ShieldAlert, color: SILO_DATA[activeSiloKey].color }
              ].map((param, pIdx) => (
                <div key={pIdx} className="bg-neutral-950 border border-neutral-900 rounded-lg p-3 text-left">
                  <div className="flex items-center justify-between text-[9px] font-mono text-neutral-500 uppercase font-bold">
                    <span>{param.label}</span>
                    <param.icon className="w-3.5 h-3.5" />
                  </div>
                  <div className={`mt-2 text-sm font-bold font-mono ${param.color}`}>
                    {param.val}
                  </div>
                </div>
              ))}
            </div>

            {/* Spline Chart */}
            <div className="flex-1 bg-neutral-950 rounded-lg border border-neutral-900 p-4 flex flex-col justify-between min-h-[160px] relative">
              <div 
                className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{
                  backgroundImage: "linear-gradient(to right, #808080 1px, transparent 1px), linear-gradient(to bottom, #808080 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />

              <div className="flex justify-between items-center text-[9px] font-mono text-neutral-500 mb-2 relative z-10">
                <span>7-DAY MOLD DECAY INDEX FORECAST</span>
                <span>LIMIT: 50.0%</span>
              </div>

              <div className="flex-1 flex items-center justify-center relative z-10">
                <svg viewBox="0 0 350 120" className="w-full h-full">
                  {/* Danger limit dashed line */}
                  <line x1="10" y1="50" x2="340" y2="50" className="stroke-red-500/40" strokeWidth="1" strokeDasharray="3 3" />
                  <text x="340" y="46" textAnchor="end" className="fill-red-500/60 text-[8px] font-mono">CRITICAL_LIMIT</text>

                  {/* Forecast Line */}
                  <motion.path
                    d={
                      activeSiloKey === "kolkata" ? "M 10,100 Q 80,95 150,70 T 290,30 T 340,15" :
                      activeSiloKey === "mumbai" ? "M 10,110 Q 80,90 150,85 T 290,65 T 340,48" :
                      "M 10,115 Q 80,112 150,110 T 290,105 T 340,103"
                    }
                    fill="none"
                    stroke={SILO_DATA[activeSiloKey].status === "CRITICAL" ? "#ef4444" : SILO_DATA[activeSiloKey].status === "WARNING" ? "#f59e0b" : "#10b981"}
                    strokeWidth="2.5"
                    animate={{
                      d: activeSiloKey === "kolkata" ? "M 10,100 Q 80,95 150,70 T 290,30 T 340,15" :
                         activeSiloKey === "mumbai" ? "M 10,110 Q 80,90 150,85 T 290,65 T 340,48" :
                         "M 10,115 Q 80,112 150,110 T 290,105 T 340,103",
                      stroke: SILO_DATA[activeSiloKey].status === "CRITICAL" ? "#ef4444" : SILO_DATA[activeSiloKey].status === "WARNING" ? "#f59e0b" : "#10b981"
                    }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
              </div>

              <div className="flex justify-between text-[9px] font-mono text-neutral-600 mt-2">
                <span>Day 1 (Current)</span>
                <span>Day 4</span>
                <span>Day 7 (Forecast)</span>
              </div>
            </div>

          </div>

        </div>
      </ScrollParallax>

      </section>

      {/* 5. KEY BENEFITS SECTION */}
      <section className="relative w-full max-w-5xl mx-auto py-16 md:py-28 flex flex-col items-center space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Benefits
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold tracking-tight text-white"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Stabilize Storage Inventory lifespan
          </motion.h2>
        </div>

        {/* 4 Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full"
          variants={STAGGER_CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {[
            {
              title: "Preemptive Safety Warnings",
              desc: "Identify biological moisture pockets weeks before visible grain rot manifests, preventing lot rejection losses.",
              icon: ShieldAlert
            },
            {
              title: "Silo Storage Extension",
              desc: "Maintains optimal climate boundaries in silos, extending inventory shelf life index logs by up to 180 days.",
              icon: Database
            },
            {
              title: "Optimized Aeration Savings",
              desc: "Automates warehouse ventilation fans to fire only when required, reducing operational power costs by 30%.",
              icon: Zap
            },
            {
              title: "Audit Logs Compliance",
              desc: "Generates detailed relative humidity and heat history reports required for export clearances.",
              icon: Layers
            }
          ].map((benefit, index) => (
            <motion.div
              key={index}
              variants={FADE_UP_VARIANTS}
              className="group relative bg-neutral-950/40 border border-neutral-900 rounded-2xl p-6 hover:border-emerald-500/20 transition-all duration-300 flex flex-col justify-between overflow-hidden min-h-[220px] text-left"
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

      {/* 6. INDUSTRY APPLICATIONS */}
      <section className="relative w-full max-w-5xl mx-auto py-16 md:py-28 flex flex-col items-center space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Use Cases
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold tracking-tight text-white animate-fade-in"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Silo & Storage Ingestion Applications
          </motion.h2>
        </div>

        {/* 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
          {[
            {
              title: "Grain Silo Operations Complexes",
              desc: "Managing massive bulk grain inventory complexes. Integrates sensor matrices to dispatch aeration playbooks when high relative humidity spots are detected.",
              icon: Layers,
              badge: "BULK STORAGE"
            },
            {
              title: "Food Processing Plants",
              desc: "Scanning incoming crop supplies before raw materials check-in. Prevents toxic aflatoxin lots from contaminate clean production silos.",
              icon: Database,
              badge: "RAW INGESTION"
            },
            {
              title: "Commodity Traders & Brokers",
              desc: "Verifying lot safety profiles prior to export shipping. Provides compliance audit trail reports to secure international custom approvals.",
              icon: Globe,
              badge: "EXPORT LOGISTICS"
            }
          ].map((useCase, idx) => (
            <motion.div
              key={idx}
              className="group relative bg-neutral-950/40 border border-neutral-900 rounded-2xl p-6 hover:border-emerald-500/20 transition-all duration-300 flex flex-col justify-between overflow-hidden min-h-[260px]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="w-10 h-10 rounded-lg border border-neutral-855 bg-neutral-900/30 flex items-center justify-center text-neutral-450 group-hover:text-emerald-400 group-hover:border-emerald-500/10 transition-all duration-300">
                    <useCase.icon className="w-5 h-5" />
                  </div>
                  <span className="text-[9px] font-mono text-neutral-500 font-bold tracking-wider">{useCase.badge}</span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base font-bold text-white group-hover:text-emerald-350 transition-colors">
                    {useCase.title}
                  </h3>
                  <p className="text-neutral-450 text-xs leading-relaxed">
                    {useCase.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </section>

      {/* 7. CASE STUDY SECTION */}
      <section className="relative w-full max-w-5xl mx-auto py-16 md:py-28 flex flex-col items-center space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Success Story
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold tracking-tight text-white animate-fade-in"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Decay Mitigation in Practice
          </motion.h2>
        </div>

        {/* Case study quote block */}
        <motion.div 
          className="relative overflow-hidden rounded-3xl border border-neutral-900 bg-neutral-950/40 p-8 md:p-12 text-left shadow-2xl max-w-4xl w-full"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute inset-0 bg-emerald-500/[0.01] pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Testimonial (Col 8) */}
            <div className="md:col-span-8 space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 text-[10px] font-mono uppercase text-emerald-455 font-bold tracking-wider">
                Case Study
              </span>

              <p className="text-neutral-300 text-lg md:text-xl font-normal leading-relaxed">
                "We integrated AflaPredict's warning console to monitor microclimates. The system flags temperature and moisture spikes days before standard checks. Aeration adjustments clear humidity zones, maintaining complete crop protection."
              </p>

              <div className="space-y-1.5 pt-4 border-t border-neutral-900/60">
                <div className="text-sm font-bold text-white">Satyendra Kumar Singh</div>
                <div className="text-xs text-neutral-500 font-mono">BOD, Parsara FPO</div>
              </div>
            </div>

            {/* Metrics cards (Col 4) */}
            <div className="md:col-span-4 bg-neutral-900/20 border border-neutral-900 rounded-2xl p-6 space-y-4">
              <div className="text-[10px] font-mono text-neutral-500 font-bold uppercase tracking-wider">Parsara FPO Metrics</div>
              
              <div className="space-y-2">
                <div className="text-2xl font-bold font-mono text-emerald-450">
                  <CountUp end={100} suffix="%" />
                </div>
                <div className="text-xs text-neutral-300">Reduction in storage mold contamination rejections.</div>
              </div>

              <div className="space-y-2 pt-2 border-t border-neutral-900/40">
                <div className="text-2xl font-bold font-mono text-white">
                  <CountUp end={1.2} decimals={1} prefix="$" suffix="M" />
                </div>
                <div className="text-xs text-neutral-300">Annual inventory loss savings verified.</div>
              </div>
            </div>

          </div>
        </motion.div>

      </section>

      {/* 8. CTA BANNER */}
      <section className="relative w-full max-w-4xl mx-auto py-16 md:py-28">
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
              Integrate AflaPredict
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              Secure Your Bulk Grain Storage
            </h2>

            <p className="text-neutral-455 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
              Connect our AI forecasting models to your silo sensor matrices to monitor grain decay limits proactively.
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
                Contact AI Engineers
                <ArrowUpRight className="w-4.5 h-4.5 text-neutral-400" />
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  )
}
