import SEO from "@/components/seo/SEO"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion"
import { 
  ArrowRight, 
  ArrowUpRight, 
  Zap, 
  Droplets, 
  Award, 
  Eye, 
  CheckCircle2, 
  Activity, 
  Layers, 
  Scale, 
  Globe, 
  ChevronRight, 
  Play, 
  Sparkles
} from "lucide-react"
import { Button } from "@/components/ui/button"
import iphyDeviceImg from "@/assets/images/iphy_device.png"

// Wavelength Absorption Curves for interactive simulation
interface SpectralCurve {
  name: string
  color: string
  points: string // SVG path path data
  peaks: string[]
}

const SPECTRAL_CURVES: Record<string, SpectralCurve> = {
  wheat: {
    name: "Wheat Lot #884",
    color: "#10b981", // emerald
    points: "M 30,150 Q 80,60 130,140 T 230,80 T 330,160 T 370,120",
    peaks: ["940nm (Moisture peak): HIGH", "1200nm (Starch peak): NORMAL", "1450nm (Protein peak): OPTIMAL"]
  },
  maize: {
    name: "Maize Lot #412",
    color: "#f59e0b", // amber
    points: "M 30,160 Q 70,110 120,70 T 210,150 T 310,90 T 370,140",
    peaks: ["940nm (Moisture peak): OPTIMAL", "1200nm (Starch peak): HIGH", "1450nm (Protein peak): LOW"]
  },
  rice: {
    name: "Rice Lot #905",
    color: "#14b8a6", // teal
    points: "M 30,130 Q 90,90 140,150 T 240,60 T 340,130 T 370,100",
    peaks: ["940nm (Moisture peak): LOW", "1200nm (Starch peak): OPTIMAL", "1450nm (Protein peak): HIGH"]
  }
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
    <div ref={ref} className="w-full h-full flex items-center justify-center">
      <motion.div style={{ y }} className="w-full h-full flex items-center justify-center">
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

export default function IPhyPage() {
  const [activeCurveKey, setActiveCurveKey] = useState<string>("wheat")
  const [activeStep, setActiveStep] = useState<number>(0)
  const [isHoveredCta, setIsHoveredCta] = useState(false)
  const [showRay, setShowRay] = useState(true)

  // Pulsing scan ray animation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setShowRay((prev) => !prev)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col w-full">
      <SEO 
        title="IPhy Handheld Spectroscopy Scanner" 
        description="Near-infrared multi-spectral crop diagnostic checking at the farm gate. Analyze grain moisture, protein, and safety limits in under 30 seconds." 
        canonicalUrl="/products/iphy"
      />
      
      {/* 1. HERO SECTION (Apple style) */}
      <section className="relative min-h-[70vh] flex flex-col justify-center items-center pt-28 pb-16 md:pt-36 md:pb-28 text-center overflow-hidden border-b border-neutral-900/60">
        
        {/* Subtle glow backdrop */}
        <div className="absolute top-[-10%] left-[50%] -translate-x-[50%] w-[600px] h-[400px] rounded-full bg-emerald-500/[0.03] blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-6 px-6">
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
              Handheld AI Analyzer <Sparkles className="w-3 h-3 text-emerald-400" />
            </span>
          </motion.div>

          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            AI-Powered Grain{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">
              Quality Analysis
            </span>
          </motion.h1>

          <motion.p 
            className="text-neutral-400 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Instant, objective, and data-driven quality assessment. Analyze crop moisture, purity, and grade profiles in under 30 seconds directly at the farm-gate.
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
              Request Demo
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
              <Play className="w-4 h-4 fill-neutral-300 text-neutral-300" />
              Watch Launch Film
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 2. PRODUCT OVERVIEW SECTION */}
      <section className="relative w-full max-w-5xl mx-auto py-16 md:py-28 flex flex-col items-center space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Product Overview
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold tracking-tight text-white"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Edge Diagnostics in the Palm of Your Hand
          </motion.h2>
        </div>

        {/* Text Block */}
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
                Spectroscopic Near-Infrared NIR Edge Engine
              </h3>
              <p className="text-neutral-450 text-sm md:text-base leading-relaxed">
                The IPhy scanner combines multi-wavelength near-infrared reflection sensor arrays with edge convolutional neural networks (CNNs). By measuring absorption curves on crop seed surfaces, IPhy identifies internal moisture content, protein density, and mold safety bounds without chemical reagents.
              </p>
            </div>
            <div className="md:col-span-4 bg-neutral-900/30 border border-neutral-900 rounded-xl p-5 space-y-3 font-mono text-xs text-neutral-400">
              <div className="text-[10px] text-neutral-500 font-bold uppercase">Hardware Specs</div>
              <div className="flex justify-between border-b border-neutral-900/60 pb-1.5">
                <span>WAVELENGTHS</span>
                <span className="text-white">900nm - 1700nm</span>
              </div>
              <div className="flex justify-between border-b border-neutral-900/60 pb-1.5">
                <span>SCAN SPEED</span>
                <span className="text-emerald-450">{"< 10 seconds"}</span>
              </div>
              <div className="flex justify-between">
                <span>SYNC RAILS</span>
                <span className="text-white">BLE 5.2 / Wi-Fi</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. HOW IT WORKS SECTION (Interactive Spectrometer curve logs) */}
      <section className="relative w-full max-w-5xl mx-auto py-16 md:py-28 flex flex-col items-center space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Workflow Process
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold tracking-tight text-white"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            How It Works
          </motion.h2>
        </div>

        {/* Interactive simulation box */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Interactive selector (Col 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4 text-left">
            <div className="space-y-4">
              <span className="text-xs font-mono text-neutral-450 font-bold uppercase tracking-wider block">Interactive Wavelength Simulator</span>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Select a crop lot to simulate how the IPhy scanner analyzes reflectance absorption levels to determine quality indices.
              </p>
            </div>

            <div className="flex flex-col gap-3 py-4">
              {Object.keys(SPECTRAL_CURVES).map((key) => {
                const curve = SPECTRAL_CURVES[key]
                const isActive = activeCurveKey === key
                return (
                  <button
                    key={key}
                    onClick={() => setActiveCurveKey(key)}
                    aria-label={`Select ${curve.name}`}
                    aria-selected={isActive}
                    role="tab"
                    className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 focus-visible:border-emerald-500 ${
                      isActive 
                        ? "border-emerald-500/40 bg-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.2)]" 
                        : "border-neutral-900 bg-neutral-950/20 hover:border-neutral-805 hover:bg-neutral-900/10"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-bold ${isActive ? "text-emerald-450" : "text-white"}`}>
                        {curve.name}
                      </span>
                      <ChevronRight className={`w-4 h-4 text-neutral-500 transition-transform ${isActive ? "translate-x-0.5 text-emerald-455" : ""}`} />
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Workflow steps sequence */}
            <div className="flex gap-2 p-1.5 rounded-lg bg-neutral-900/60 border border-neutral-855 justify-between" role="tablist">
              {["Capture", "Analyze", "Grade", "Report"].map((step, idx) => (
                <button
                  key={step}
                  onClick={() => setActiveStep(idx)}
                  aria-label={`Step ${idx + 1}: ${step}`}
                  aria-selected={activeStep === idx}
                  role="tab"
                  className={`flex-1 py-1.5 rounded text-[10px] font-bold tracking-wider uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 ${
                    activeStep === idx 
                      ? "bg-emerald-500/10 text-emerald-450" 
                      : "text-neutral-550 hover:text-neutral-350"
                  }`}
                >
                  {step}
                </button>
              ))}
            </div>
          </div>

          {/* Right: SVG chart simulator (Col 7) */}
          <div className="lg:col-span-7 border border-neutral-900 bg-neutral-950/40 rounded-2xl p-6 flex flex-col justify-between text-left min-h-[300px] overflow-hidden relative">
            <div className="absolute inset-0 bg-emerald-500/[0.005] blur-2xl pointer-events-none" />

            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono text-white font-bold">Reflectance Spectra Absorption</span>
              </div>
              <span className="text-[9px] font-mono text-neutral-500">900 - 1700 nm Range</span>
            </div>

            {/* Chart SVG */}
            <div className="flex-1 bg-neutral-900/20 rounded-lg border border-neutral-900/60 p-4 flex items-center justify-center relative min-h-[160px]">
              
              {/* Grid backdrop */}
              <div 
                className="absolute inset-0 opacity-[0.08] pointer-events-none"
                style={{
                  backgroundImage: "linear-gradient(to right, #808080 1px, transparent 1px), linear-gradient(to bottom, #808080 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />

              <svg viewBox="0 0 400 200" className="w-full h-full relative z-10">
                {/* Wavelength wave curve */}
                <motion.path
                  d={SPECTRAL_CURVES[activeCurveKey].points}
                  fill="none"
                  stroke={SPECTRAL_CURVES[activeCurveKey].color}
                  strokeWidth="2.5"
                  animate={{
                    d: SPECTRAL_CURVES[activeCurveKey].points,
                    stroke: SPECTRAL_CURVES[activeCurveKey].color
                  }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                />
                
                {/* Baseline */}
                <line x1="20" y1="180" x2="380" y2="180" className="stroke-neutral-800" strokeWidth="1.5" />
                <line x1="20" y1="20" x2="20" y2="180" className="stroke-neutral-800" strokeWidth="1.5" />
              </svg>

            </div>

            {/* Analysis details footer */}
            <div className="mt-4 pt-4 border-t border-neutral-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[10px] font-mono">
              <span className="text-neutral-500 uppercase font-bold">Detected Peaks:</span>
              <div className="flex flex-wrap gap-2 text-white">
                {SPECTRAL_CURVES[activeCurveKey].peaks.map((peak, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-850">
                    {peak}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* 4. FEATURE CARDS */}
      <section className="relative w-full max-w-5xl mx-auto py-16 md:py-28 flex flex-col items-center space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Scanner Features
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold tracking-tight text-white animate-fade-in"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Multi-Diagnostic Sensing Suite
          </motion.h2>
        </div>

        {/* Feature Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full"
          variants={STAGGER_CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {[
            {
              title: "Computer Vision",
              desc: "Deep visual algorithms count discolored seeds, evaluate kernel fractures, and categorize foreign matter counts.",
              icon: Eye
            },
            {
              title: "Moisture Detection",
              desc: "Near-infrared absorption scans calculate moisture percentage profiles in 10 seconds, protecting grain stock storage.",
              icon: Droplets
            },
            {
              title: "Quality Grading",
              desc: "Instantly routes scan parameters to regional market grade standards (A/B/C) to calculate purchase pricing.",
              icon: Award
            },
            {
              title: "Fast Results",
              desc: "Syncs analysis files via Bluetooth or Wi-Fi to FPO ledger logs in under 30 seconds, accelerating truck throughput.",
              icon: Zap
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

      {/* 5. PRODUCT VISUAL SECTION (Apple showcase layout) */}
      <section className="relative w-full max-w-5xl mx-auto py-16 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          
          {/* Left info column (Col 5) */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex px-2.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-[10px] font-mono text-neutral-450 font-bold uppercase tracking-wider">
              Diagnostic Hardware
            </span>
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
              Calibrated for Field Sourcing
            </h3>
            <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
              Designed to withstand dusty hub environments, the IPhy handheld analyzer is dustproof and splashproof. The high-capacity battery provides up to 14 hours of field operations.
            </p>

            <div className="space-y-3 pt-2">
              {[
                "10-second spectral scanning",
                "Bluetooth & Wi-Fi automatic logs sync",
                "Dry testing - 100% chemical reagent-free",
                "Calibrated to regional lab control samples"
              ].map((point, pIdx) => (
                <div key={pIdx} className="flex items-center gap-2.5 text-xs text-neutral-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual container (Col 7) */}
          <div className="lg:col-span-7 flex justify-center items-center relative min-h-[350px] sm:min-h-[420px] w-full">
            
            {/* Spotlight ring backlights */}
            <div className="absolute inset-0 bg-emerald-500/[0.02] blur-3xl rounded-full pointer-events-none" />
            
            {/* Diagnostic laser guide */}
            <AnimatePresence>
              {showRay && (
                <motion.div 
                  className="absolute left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_#34d399] z-20"
                  initial={{ top: "30%" }}
                  animate={{ top: "70%" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 2.5, ease: "easeInOut", repeat: Infinity }}
                />
              )}
            </AnimatePresence>

            <ScrollParallax yRange={[15, -15]}>
              <motion.div 
                className="w-full max-w-[380px] aspect-[4/5] border border-neutral-900 bg-neutral-950/60 rounded-3xl p-8 overflow-hidden flex flex-col items-center justify-center relative group"
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Dot grid */}
                <div 
                  className="absolute inset-0 opacity-5 pointer-events-none"
                  style={{
                    backgroundImage: "radial-gradient(circle, #34d399 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />

                {/* Physical scanner image */}
                <img 
                  src={iphyDeviceImg} 
                  alt="IPhy Handheld Scanner Device" 
                  loading="lazy"
                  decoding="async"
                  className="w-56 sm:w-64 h-auto object-contain relative z-10 transition-transform duration-500 group-hover:scale-105 select-none"
                />

                {/* Status capsule */}
                <div className="absolute bottom-5 left-[50%] -translate-x-[50%] bg-neutral-950/80 border border-neutral-900 rounded-full px-3 py-1.5 flex items-center gap-2 text-[9px] font-mono text-neutral-400 z-10">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  IPHY_SCANNER_CONNECTED
                </div>
              </motion.div>
            </ScrollParallax>

          </div>

        </div>
      </section>

      {/* 6. COMPARISON SECTION (Traditional vs IPhy) */}
      <section className="relative w-full max-w-5xl mx-auto py-16 md:py-28 flex flex-col items-center space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Efficiency Comparison
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold tracking-tight text-white animate-fade-in"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Traditional Lab vs IPhy Scanner
          </motion.h2>
          <p className="text-neutral-400 text-sm md:text-base max-w-lg mx-auto">
            Review how our handheld AI diagnostic solution contrasts with traditional grain inspection methods.
          </p>
        </div>

        {/* Comparison grid layout */}
        <div className="w-full border border-neutral-900 bg-neutral-950/40 rounded-2xl overflow-hidden shadow-xl text-left">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-900 bg-neutral-950/80 text-neutral-400 font-mono text-[10px] uppercase font-bold tracking-wider">
                  <th className="py-5 px-6">Evaluation Criteria</th>
                  <th className="py-5 px-6">Traditional Laboratory Testing</th>
                  <th className="py-5 px-6 text-emerald-450">AgriQ IPhy Scanner</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-900 text-neutral-350">
                {[
                  { crit: "Sensing Speed", trad: "30 - 60 minutes per batch sample", iphy: "< 30 seconds total checkout time", highlight: true },
                  { crit: "Hardware Portability", trad: "Stationary, benchtop laboratory setup", iphy: "Handheld, battery-powered field scanner" },
                  { crit: "Grading Consistency", trad: "Varies due to visual human inspector bias", iphy: "99.4% consistent algorithm-defined grading", highlight: true },
                  { crit: "Sourcing Payout Sync", trad: "Manual log entry into spreadsheet tools", iphy: "Automatic BLE / Wi-Fi blockchain ledgers sync", highlight: true },
                  { crit: "Chemical Reagents", trad: "Often requires toxic chemical powders/liquids", iphy: "100% dry, reagent-free spectral analysis" },
                  { crit: "Maintenance & SLA", trad: "High calibration checks, delicate bulbs", iphy: "Ruggedized shell, dustproof, factory calibrated" }
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-neutral-900/25 transition-colors">
                    <td className="py-4.5 px-6 font-semibold text-white">{row.crit}</td>
                    <td className="py-4.5 px-6 text-neutral-450">{row.trad}</td>
                    <td className={`py-4.5 px-6 ${row.highlight ? "text-emerald-400 font-medium" : "text-neutral-200"}`}>
                      {row.iphy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </section>

      {/* 7. USE CASES SECTION */}
      <section className="relative w-full max-w-5xl mx-auto py-16 md:py-28 flex flex-col items-center space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full border border-neutral-800 bg-neutral-950/60 text-[10px] font-mono uppercase tracking-wider text-neutral-450 select-none">
            Field Applications
          </div>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold tracking-tight text-white animate-fade-in"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            Sensing Sourcing Use Cases
          </motion.h2>
        </div>

        {/* 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
          {[
            {
              title: "Procurement Agencies",
              desc: "Grading raw grains at regional farm-gates. Enables buyers to pay growers based on verified moisture metrics instantly, avoiding subjective rating disputes.",
              icon: Scale,
              badge: "FARM GATE"
            },
            {
              title: "Warehouse Silos Complexes",
              desc: "Scanning lot moisture during storage unload check-ins. Prevents mixing high-moisture lots with dry grains, reducing storage rot risks by 80%.",
              icon: Layers,
              badge: "STORAGE COMPLEX"
            },
            {
              title: "Export & Food Processors",
              desc: "Verifying lot characteristics before transit dispatch loading. Generates certified compliance reports matching target country import specifications.",
              icon: Globe,
              badge: "EXPORT GATE"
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

      {/* 8. CTA BANNER SECTION */}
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
              IPHY scanner trial
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              Standardize Your Sourcing Diagnostics
            </h2>

            <p className="text-neutral-455 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
              Order an onboarding test kit. We provide 2 scanner devices, FPO training videos, and integration credentials for your digital ledgers.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button
                size="lg"
                className="bg-white text-black hover:bg-neutral-200 font-semibold rounded-full px-8 py-6 text-sm shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300 group flex items-center justify-center gap-2 w-full sm:w-auto"
                onMouseEnter={() => setIsHoveredCta(true)}
                onMouseLeave={() => setIsHoveredCta(false)}
              >
                Request Trial Kit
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
                Connect Solutions Team
                <ArrowUpRight className="w-4.5 h-4.5 text-neutral-400" />
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  )
}
