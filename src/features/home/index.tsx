import SEO from "@/components/seo/SEO"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence, useInView, useScroll, useTransform } from "framer-motion"
import { 
  Play, 
  ArrowRight, 
  Leaf, 
  ShieldAlert, 
  CheckCircle2, 
  MapPin, 
  AlertTriangle, 
  Thermometer, 
  Droplets,
  Sparkles,
  TrendingUp,
  Activity,
  UserX,
  EyeOff,
  Clock,
  Layers,
  Cpu,
  BrainCircuit,
  BarChart3,
  Link2,
  DollarSign,
  Users,
  Eye,
  Award,
  Zap,
  Scan
} from "lucide-react"
import { Button } from "@/components/ui/button"
import iphyDeviceImg from "@/assets/images/iphy_device.png"

// Custom animated count-up statistic component
function CountUp({ end, duration = 2, decimals = 0, suffix = "" }: { end: number, duration?: number, decimals?: number, suffix?: string }) {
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
    <span ref={elementRef}>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  )
}

// Global Animation Variants for Scroll Reveals
const FADE_UP_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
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
      staggerChildren: 0.1
    }
  }
}

// ScrollParallax helper component
function ScrollParallax({ children, yRange = [30, -30] }: { children: React.ReactNode, yRange?: [number, number] }) {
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

// Type definitions for Dashboard tabs
type TabType = "scan" | "path" | "risk"

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<TabType>("scan")
  const [isHoveredCta, setIsHoveredCta] = useState(false)
  const [hoveredSilo, setHoveredSilo] = useState<number | null>(null)

  // Quality scan simulation state
  const [scanProgress, setScanProgress] = useState(100)
  const [isScanning, setIsScanning] = useState(false)

  const triggerScan = () => {
    if (isScanning) return
    setIsScanning(true)
    setScanProgress(0)
    
    let progress = 0
    const interval = setInterval(() => {
      progress += 5
      setScanProgress(progress)
      if (progress >= 100) {
        clearInterval(interval)
        setIsScanning(false)
      }
    }, 100)
  }

  return (
    <div className="flex flex-col w-full">
      <SEO 
        title="Smarter Agricultural Supply Chains" 
        description="Digitize crop procurement transactions, automate multi-spectral quality checking, enable cryptographic batch traceability, and proactively forecast silo crop decay." 
        canonicalUrl="/"
      />
      
      <section className="relative min-h-[80vh] flex flex-col justify-center items-center pt-28 pb-16 md:pt-36 md:pb-28">
        <div className="w-full max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 w-full items-center">
          
          {/* Hero Left: Copy & CTA */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-6 text-left">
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
              <span className="flex items-center gap-1">
                AgriQ.ai v2.4 Redesign <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              </span>
            </motion.div>

            <motion.h1 
              className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tighter text-white leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Quality Intelligence for{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">
                Agricultural Supply Chains
              </span>
            </motion.h1>

            <motion.p 
              className="text-neutral-400 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              AI-powered procurement, quality testing, traceability, and risk prediction for modern agricultural enterprises.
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
                Watch Product Tour
              </Button>
            </motion.div>
          </div>

          {/* Hero Right: Interactive Dashboard */}
          <motion.div 
            className="lg:col-span-7 w-full flex flex-col"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <ScrollParallax yRange={[15, -15]}>
              <div className="border border-neutral-900 hover:border-neutral-800/80 bg-neutral-950/50 backdrop-blur-md rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.3)] transition-all duration-300 overflow-hidden flex flex-col min-h-[460px]">
              
              {/* Mock OS Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-900 bg-neutral-950/40">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
                  <span className="text-[10px] text-neutral-600 font-mono ml-4 select-none">agriq-dashboard-v2.0</span>
                </div>
                <div className="flex bg-neutral-900/80 p-0.5 rounded-full border border-neutral-800/60">
                  {(["scan", "path", "risk"] as TabType[]).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wide transition-all duration-300 capitalize ${
                        activeTab === tab 
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/15" 
                          : "text-neutral-500 hover:text-neutral-300 border border-transparent"
                      }`}
                    >
                      {tab === "scan" ? "Quality Scan" : tab === "path" ? "Supply Path" : "Risk Radar"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dashboard Inner Display */}
              <div className="p-6 flex-1 flex flex-col">
                <AnimatePresence mode="wait">
                  
                  {/* Quality Scan View */}
                  {activeTab === "scan" && (
                    <motion.div
                      key="scan"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="flex-1 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <Leaf className="w-5 h-5 text-emerald-400" />
                          <div className="text-left">
                            <div className="text-sm font-semibold text-white">Grain Moisture & Quality</div>
                            <div className="text-[10px] text-neutral-500">Real-time Spectral Scan</div>
                          </div>
                        </div>
                        <Button 
                          size="sm"
                          onClick={triggerScan}
                          disabled={isScanning}
                          className="bg-emerald-500 hover:bg-emerald-400 text-black text-[11px] font-semibold px-3 py-1 h-7 rounded-md shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all duration-300"
                        >
                          {isScanning ? "Scanning..." : "Start Scan"}
                        </Button>
                      </div>

                      <div className="relative flex-1 bg-neutral-900/10 rounded-xl border border-neutral-900 flex items-center justify-center p-6 min-h-[180px] overflow-hidden">
                        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]" />
                        
                        <svg viewBox="0 0 100 100" className="w-24 h-24 text-emerald-400/80 z-10">
                          <motion.path
                            d="M50 15 C65 35, 75 55, 50 85 C25 55, 35 35, 50 15 Z"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                          />
                          <motion.path
                            d="M50 15 C52 35, 60 55, 50 85"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeDasharray="3 3"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
                          />
                          <circle cx="50" cy="50" r="2" className="fill-emerald-400 animate-ping" />
                        </svg>

                        {isScanning && (
                          <motion.div
                            className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_#34d399] z-20"
                            initial={{ top: "10%" }}
                            animate={{ top: "90%" }}
                            transition={{
                              repeat: Infinity,
                              duration: 1.5,
                              ease: "easeInOut",
                            }}
                          />
                        )}

                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-neutral-400">
                          <span>SCAN_STATUS: {isScanning ? "IN_PROGRESS" : "READY"}</span>
                          <span>CONFIDENCE: {isScanning ? `${Math.min(99, scanProgress)}%` : "99.4%"}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mt-4">
                        {[
                          { label: "Moisture", val: isScanning ? "--" : "12.4%", unit: "Optimal", color: "text-emerald-400", icon: Droplets },
                          { label: "Temperature", val: isScanning ? "--" : "21.8°C", unit: "Normal", color: "text-emerald-400", icon: Thermometer },
                          { label: "Aflatoxin", val: isScanning ? "--" : "< 2 ppb", unit: "Safe (Grade A)", color: "text-emerald-400", icon: CheckCircle2 },
                        ].map((metric, i) => (
                          <div key={i} className="bg-neutral-900/30 rounded-xl p-3 border border-neutral-900 flex flex-col justify-between text-left">
                            <div className="flex items-center justify-between text-neutral-500 text-[9px] uppercase font-bold tracking-wider">
                              <span>{metric.label}</span>
                              <metric.icon className="w-3.5 h-3.5" />
                            </div>
                            <div className="mt-2 flex items-baseline gap-1">
                              <span className="text-base font-bold text-white font-mono">{metric.val}</span>
                            </div>
                            <span className={`text-[9px] font-semibold mt-1 ${metric.color}`}>
                              {metric.unit}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Supply Path View */}
                  {activeTab === "path" && (
                    <motion.div
                      key="path"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="flex-1 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-left">
                          <div className="text-sm font-semibold text-white">Batches & Ledger History</div>
                          <div className="text-[10px] text-neutral-500">Lot ID: #AQ-GRAIN-9941</div>
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/15 text-[9px] text-emerald-400 font-semibold font-mono">
                          SECURE_BLOCKCHAIN
                        </div>
                      </div>

                      <div className="flex-1 bg-neutral-900/10 rounded-xl border border-neutral-900 p-6 flex flex-col justify-center gap-6 relative">
                        <div className="absolute left-[54px] md:left-[95px] top-[45px] bottom-[45px] w-0.5 bg-neutral-800/80" />
                        
                        {[
                          { step: "1. Farm Procurement", loc: "Punjab Hub A", status: "Harvest Certified", time: "Jun 12, 08:30 AM", active: true },
                          { step: "2. Warehouse Storage", loc: "Delhi Silo Complex", status: "Temp/Moisture Verified", time: "Jun 14, 02:15 PM", active: true },
                          { step: "3. Transit Dispatch", loc: "Mumbai Port Transit", status: "En Route", time: "Active Now", active: true, pulse: true },
                        ].map((item, i) => (
                          <div key={i} className="flex items-start gap-4 md:gap-8 relative z-10">
                            
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
                              item.pulse 
                                ? "bg-emerald-950/80 border-emerald-500 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.3)]" 
                                : "bg-neutral-900 border-neutral-800 text-neutral-500"
                            }`}>
                              {item.pulse ? (
                                <motion.div 
                                  className="relative flex items-center justify-center"
                                  animate={{ scale: [1, 1.12, 1] }}
                                  transition={{ repeat: Infinity, duration: 2 }}
                                >
                                  <MapPin className="w-5 h-5" />
                                </motion.div>
                              ) : (
                                <CheckCircle2 className="w-5 h-5 text-neutral-500" />
                              )}
                            </div>

                            <div className="flex-1 text-left">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                <span className="text-xs font-semibold text-white">{item.step}</span>
                                <span className="text-[9px] font-mono text-neutral-500">{item.time}</span>
                              </div>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="text-[10px] text-neutral-400">{item.loc}</span>
                                <span className="w-1 h-1 rounded-full bg-neutral-700" />
                                <span className={`text-[9px] font-medium ${item.pulse ? "text-emerald-400" : "text-neutral-500"}`}>
                                  {item.status}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Risk Radar View */}
                  {activeTab === "risk" && (
                    <motion.div
                      key="risk"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="flex-1 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-left">
                          <div className="text-sm font-semibold text-white">AI Predictive Risk Engine</div>
                          <div className="text-[10px] text-neutral-500">Route & Harvest Delay Alerts</div>
                        </div>
                        <div className="flex items-center gap-1 text-[9px] text-amber-400 font-semibold font-mono bg-amber-500/10 border border-amber-500/15 px-2 py-0.5 rounded-md">
                          <AlertTriangle className="w-3.5 h-3.5" /> 1 ACTIVE ALERT
                        </div>
                      </div>

                      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-amber-500/5 rounded-xl border border-amber-500/15 p-4 flex flex-col justify-between text-left">
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] font-bold text-amber-500 uppercase tracking-wider">Storage Delay Risk</span>
                            <ShieldAlert className="w-4 h-4 text-amber-500" />
                          </div>
                          <div className="mt-2">
                            <div className="text-xl font-bold text-white font-mono">82%</div>
                            <p className="text-neutral-400 text-[11px] mt-1 leading-relaxed">
                              Rainfall forecast of 45mm near Delhi Warehouse C on June 18 may spike moisture thresholds.
                            </p>
                          </div>
                          <div className="text-[9px] font-mono text-amber-500/80 mt-2 bg-amber-500/10 p-1.5 rounded border border-amber-500/10">
                            ACTION: Seal ventilations by Jun 17
                          </div>
                        </div>

                        <div className="bg-neutral-900/30 rounded-xl border border-neutral-900 p-4 flex flex-col justify-between text-left">
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider">Procurement Stability</span>
                            <Activity className="w-4 h-4 text-neutral-400" />
                          </div>
                          
                          <div className="h-16 flex items-end justify-between gap-1 relative my-2">
                            <svg viewBox="0 0 100 40" className="w-full h-full text-emerald-500/60 overflow-visible">
                              <motion.path
                                d="M0 30 Q15 20, 30 25 T60 10 T90 28 T100 5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 1.5 }}
                              />
                              <path
                                d="M0 30 Q15 20, 30 25 T60 10 T90 28 T100 5 L100 40 L0 40 Z"
                                fill="url(#hero-emerald-gradient)"
                                className="opacity-10"
                              />
                              <defs>
                                <linearGradient id="hero-emerald-gradient" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#10b981" />
                                  <stop offset="100%" stopColor="transparent" />
                                </linearGradient>
                              </defs>
                              <circle cx="100" cy="5" r="2.5" className="fill-emerald-400 animate-ping" />
                            </svg>
                          </div>

                          <div className="flex items-center justify-between mt-1 text-[9px] font-mono text-neutral-400 border-t border-neutral-900 pt-2">
                            <span>VOLATILITY: LOW (2.1%)</span>
                            <span className="text-emerald-400 flex items-center gap-0.5">
                              <TrendingUp className="w-3.5 h-3.5" /> STABLE
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>

              {/* OS Footer */}
              <div className="px-6 py-3 border-t border-neutral-900 bg-neutral-950/60 flex items-center justify-between text-[10px] text-neutral-500 font-mono">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  AgriQ Predictive Engine Connected
                </span>
                <span>latency: 18ms</span>
              </div>

              </div>
            </ScrollParallax>
          </motion.div>
        </div>
      </div>
    </section>

      {/* 2. TRUSTED BY SECTION */}
      <motion.section 
        className="w-full border-y border-neutral-900/60 py-12 flex flex-col items-center gap-8 bg-neutral-950/20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-neutral-500 text-[10px] font-bold tracking-[0.2em] uppercase select-none text-center px-4">
          Trusted by FPOs, processors, exporters, and agricultural enterprises
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 w-full max-w-4xl opacity-40 hover:opacity-80 transition-opacity duration-500 px-6">
          {[
            { name: "STPI", d: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" },
            { name: "DST", d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7" },
            { name: "FASAL", d: "M12 2L2 22h20L12 2z" },
            { name: "IIT ROPAR", d: "M22 12h-4l-3 9L9 3l-3 9H2" },
            { name: "AGHUB", d: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z M12 6a6 6 0 0 1 6 6" },
          ].map((logo, idx) => (
            <div key={idx} className="flex items-center gap-2 text-neutral-400 select-none group cursor-default">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2 group-hover:text-emerald-400 transition-colors duration-300">
                <path d={logo.d} />
              </svg>
              <span className="font-semibold tracking-wider text-xs text-neutral-300">{logo.name}</span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* 3. PROBLEM STATEMENT SECTION */}
      <section className="w-full py-16 md:py-28 flex flex-col items-center text-center relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(16,185,129,0.015),transparent_60%)] pointer-events-none" />

        <div className="space-y-4 max-w-3xl mx-auto z-10 px-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 backdrop-blur-sm text-xs font-semibold tracking-wider text-emerald-400 select-none">
            The Challenge
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white leading-tight">
            Agricultural quality remains <br className="hidden md:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-100 to-neutral-450">
              fragmented and inconsistent.
            </span>
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Legacy supply chains rely on outdated processes that bleed value, mask risks, and fail to satisfy modern food safety benchmarks.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-16 z-10 px-6"
          variants={STAGGER_CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {[
            {
              title: "Manual Quality Assessment",
              desc: "Inconsistent grading, manual grain probe errors, and subjective visual auditing lead to high dispute rates and margin leakage.",
              icon: UserX,
            },
            {
              title: "Lack of Transparency",
              desc: "Opaque transactions and limited batch-level traceability between producers, hubs, and buyers create verification blind spots.",
              icon: EyeOff,
            },
            {
              title: "Delayed Risk Detection",
              desc: "Microbial count, moisture spikes, and aflatoxin contamination issues are often discovered too late, causing complete lot rejection.",
              icon: Clock,
            }
          ].map((item, idx) => {
            const IconComponent = item.icon
            return (
              <motion.div
                key={idx}
                variants={FADE_UP_VARIANTS}
                className="group relative bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-2xl p-6 sm:p-8 text-left transition-all duration-300 overflow-hidden flex flex-col justify-between min-h-[260px] shadow-[0_4px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.3)]"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500/0 via-emerald-450/40 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/[0.01] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

                <div>
                  <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800/80 flex items-center justify-center text-neutral-400 group-hover:text-emerald-400 group-hover:border-emerald-950 transition-all duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white tracking-tight mt-6 group-hover:text-neutral-100 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm mt-3 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-[10px] font-mono text-neutral-600 select-none">
                  <span>0{idx + 1}</span>
                  <span className="w-6 h-[1px] bg-neutral-900 group-hover:bg-neutral-800 transition-colors" />
                  <span className="text-[9px] text-neutral-700 uppercase group-hover:text-emerald-500/40 transition-colors">CHALLENGE_LOG</span>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </section>
      {/* 4. PRODUCT ECOSYSTEM SECTION */}
      <section className="w-full border-t border-neutral-900/40 py-16 md:py-28 flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-emerald-500/[0.015] blur-[150px] pointer-events-none" />

        <div className="space-y-4 max-w-3xl mx-auto z-10 mb-16 px-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 backdrop-blur-sm text-xs font-semibold tracking-wider text-emerald-400 select-none">
            Integration Map
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white leading-tight">
            One Platform. <br className="hidden md:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-100 to-neutral-400">
              Complete Quality Intelligence.
            </span>
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Connect physical testing, market-level procurement, and machine learning risk analytics into a single data fabric.
          </p>
        </div>
        
        {/* Desktop Interactive SVG Connection Flow Map */}
        <div className="relative w-full max-w-5xl h-[500px] hidden md:block z-10">
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 500">
            <defs>
              <linearGradient id="glow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#34d399" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            {/* Connecting cables */}
            <motion.path d="M 230 135 C 360 135, 360 250, 500 250" fill="none" stroke="#141414" strokeWidth="2" />
            <motion.path
              d="M 230 135 C 360 135, 360 250, 500 250"
              fill="none"
              stroke="url(#glow-grad)"
              strokeWidth="2"
              strokeDasharray="10 30"
              animate={{ strokeDashoffset: [0, -80] }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            />

            <motion.path d="M 220 375 C 360 375, 360 250, 500 250" fill="none" stroke="#141414" strokeWidth="2" />
            <motion.path
              d="M 220 375 C 360 375, 360 250, 500 250"
              fill="none"
              stroke="url(#glow-grad)"
              strokeWidth="2"
              strokeDasharray="10 30"
              animate={{ strokeDashoffset: [0, -80] }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            />

            <motion.path d="M 770 120 C 640 120, 640 250, 500 250" fill="none" stroke="#141414" strokeWidth="2" />
            <motion.path
              d="M 770 120 C 640 120, 640 250, 500 250"
              fill="none"
              stroke="url(#glow-grad)"
              strokeWidth="2"
              strokeDasharray="10 30"
              animate={{ strokeDashoffset: [80, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            />

            <motion.path d="M 800 250 L 500 250" fill="none" stroke="#141414" strokeWidth="2" />
            <motion.path
              d="M 800 250 L 500 250"
              fill="none"
              stroke="url(#glow-grad)"
              strokeWidth="2"
              strokeDasharray="10 25"
              animate={{ strokeDashoffset: [70, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
            />

            <motion.path d="M 770 380 C 640 380, 640 250, 500 250" fill="none" stroke="#141414" strokeWidth="2" />
            <motion.path
              d="M 770 380 C 640 380, 640 250, 500 250"
              fill="none"
              stroke="url(#glow-grad)"
              strokeWidth="2"
              strokeDasharray="10 30"
              animate={{ strokeDashoffset: [80, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            />
          </svg>

          {/* Left Spokes */}
          <div className="absolute left-[5%] top-[20%] -translate-y-1/2">
            <motion.div 
              className="bg-neutral-950/90 border border-neutral-900 text-white px-5 py-3.5 rounded-2xl flex items-center gap-3.5 backdrop-blur-md shadow-md hover:border-emerald-500/30 transition-all duration-300 w-[220px] text-left group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-450 group-hover:text-emerald-400 group-hover:border-emerald-950 transition-colors">
                <Layers className="w-4.5 h-4.5" />
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-wide text-neutral-500 uppercase">INPUT SOURCE</div>
                <div className="text-sm font-extrabold text-white mt-0.5">AgriQ Procure</div>
              </div>
            </motion.div>
          </div>

          <div className="absolute left-[5%] top-[70%] -translate-y-1/2">
            <motion.div 
              className="bg-neutral-950/90 border border-neutral-900 text-white px-5 py-3.5 rounded-2xl flex items-center gap-3.5 backdrop-blur-md shadow-md hover:border-emerald-500/30 transition-all duration-300 w-[220px] text-left group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-450 group-hover:text-emerald-400 group-hover:border-emerald-950 transition-colors">
                <Cpu className="w-4.5 h-4.5" />
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-wide text-neutral-500 uppercase">PHYSICAL TESTING</div>
                <div className="text-sm font-extrabold text-white mt-0.5">IPhy Scan</div>
              </div>
            </motion.div>
          </div>

          {/* Center Processing Orb */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="relative w-40 h-40 flex items-center justify-center">
              <motion.div 
                className="absolute inset-0 rounded-full border border-dashed border-emerald-500/20"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              />
              <div className="absolute w-32 h-32 rounded-full border border-neutral-900 bg-neutral-950 shadow-[0_0_35px_rgba(16,185,129,0.06)] flex items-center justify-center">
                <motion.div 
                  className="w-24 h-24 rounded-full bg-gradient-to-tr from-emerald-500/5 to-teal-400/10 border border-emerald-500/20 flex flex-col items-center justify-center gap-0.5 select-none"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                >
                  <Sparkles className="w-6 h-6 text-emerald-400 animate-pulse" />
                  <span className="text-[9px] font-bold tracking-[0.15em] text-emerald-400 uppercase mt-1">PLATFORM</span>
                  <span className="text-xs font-bold text-white tracking-wide">AgriQ Core</span>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Right Spokes */}
          <div className="absolute right-[5%] top-[20%] -translate-y-1/2">
            <motion.div 
              className="bg-neutral-950/90 border border-neutral-900 text-white px-5 py-3.5 rounded-2xl flex items-center gap-3.5 backdrop-blur-md shadow-md hover:border-emerald-500/30 transition-all duration-300 w-[220px] text-left group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-450 group-hover:text-emerald-400 group-hover:border-emerald-950 transition-colors">
                <BrainCircuit className="w-4.5 h-4.5" />
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-wide text-neutral-500 uppercase">PREDICTIVE AI</div>
                <div className="text-sm font-extrabold text-white mt-0.5">AflaPredict</div>
              </div>
            </motion.div>
          </div>

          <div className="absolute right-[1.5%] top-[50%] -translate-y-1/2">
            <motion.div 
              className="bg-neutral-950/90 border border-neutral-900 text-white px-5 py-3.5 rounded-2xl flex items-center gap-3.5 backdrop-blur-md shadow-md hover:border-emerald-500/30 transition-all duration-300 w-[220px] text-left group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-450 group-hover:text-emerald-400 group-hover:border-emerald-950 transition-colors">
                <BarChart3 className="w-4.5 h-4.5" />
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-wide text-neutral-500 uppercase">INTELLIGENCE</div>
                <div className="text-sm font-extrabold text-white mt-0.5">Quality Analytics</div>
              </div>
            </motion.div>
          </div>

          <div className="absolute right-[5%] top-[80%] -translate-y-1/2">
            <motion.div 
              className="bg-neutral-950/90 border border-neutral-900 text-white px-5 py-3.5 rounded-2xl flex items-center gap-3.5 backdrop-blur-md shadow-md hover:border-emerald-500/30 transition-all duration-300 w-[220px] text-left group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-450 group-hover:text-emerald-400 group-hover:border-emerald-950 transition-colors">
                <Link2 className="w-4.5 h-4.5" />
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-wide text-neutral-500 uppercase">AUDIT LEDGER</div>
                <div className="text-sm font-extrabold text-white mt-0.5">Traceability</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Mobile View: Vertical list layout */}
        <div className="w-full max-w-sm mx-auto space-y-3 md:hidden px-4 z-10">
          <div className="bg-gradient-to-tr from-emerald-500/5 to-teal-400/10 border border-emerald-500/20 p-5 rounded-2xl flex flex-col items-center gap-1.5 shadow-inner">
            <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
            <div className="text-xs font-bold text-white uppercase tracking-wider">AgriQ Platform Core</div>
            <div className="text-[10px] text-neutral-500">Central Processing Ledger</div>
          </div>
          
          <div className="text-[9px] text-neutral-600 font-mono py-1 uppercase tracking-wider">CONNECTED MODULES</div>

          {[
            { name: "AgriQ Procure", label: "Procurement Verification", icon: Layers },
            { name: "IPhy Scan", label: "Physical Spectral Inspection", icon: Cpu },
            { name: "AflaPredict", label: "AI Toxin & Risk Prediction", icon: BrainCircuit },
            { name: "Quality Analytics", label: "Supply Chain Insights", icon: BarChart3 },
            { name: "Traceability", label: "Secure Ledger Audit", icon: Link2 },
          ].map((mod, i) => {
            const IconComp = mod.icon
            return (
              <div key={i} className="bg-neutral-950/60 border border-neutral-900 rounded-xl p-4 flex items-center gap-4 text-left">
                <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-850 flex items-center justify-center text-emerald-400">
                  <IconComp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{mod.name}</h4>
                  <p className="text-xs text-neutral-500 mt-0.5">{mod.label}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 5. AGRIQ PROCURE PRODUCT SHOWCASE */}
      <section className="w-full border-t border-neutral-900/40 py-16 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center text-left relative overflow-hidden px-6 max-w-7xl mx-auto">
        <div className="absolute right-0 top-1/4 w-[400px] h-[400px] rounded-full bg-emerald-500/[0.01] blur-[120px] pointer-events-none" />

        {/* Showcase Left: Copy */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 backdrop-blur-sm text-xs font-semibold tracking-wider text-emerald-400 select-none">
              MODULE SHOWCASE
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white leading-tight">
              Procure with confidence. <br className="hidden md:inline" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-100 via-neutral-200 to-neutral-450">
                Grade with precision.
              </span>
            </h2>
            <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
              AgriQ Procure links financial settlement directly to digital quality grading, eliminating grading disputes and optimizing sourcing spreads.
            </p>
          </div>

          <motion.div 
            className="space-y-6"
            variants={STAGGER_CONTAINER_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              {
                title: "Procurement Digitization",
                desc: "Replace spreadsheets with automated contracts, instant lot check-ins, and paperless grain weighbridge ticketing.",
                icon: Layers,
              },
              {
                title: "Transparent Quality-Linked Pricing",
                desc: "Calculate dynamic price sheets derived from verified moisture, grain density, and protein assays in real time.",
                icon: DollarSign,
              },
              {
                title: "Farmer Empowerment",
                desc: "Provide transparent grading certificates and automated SMS payouts directly to farmers, securing sourcing loyalty.",
                icon: Users,
              },
              {
                title: "Full Supply Chain Visibility",
                desc: "Track quality characteristics and batch location coordinates from farm-gates to central processing facilities.",
                icon: Eye,
              }
            ].map((pillar, i) => {
              const Icon = pillar.icon
              return (
                <motion.div 
                  key={i} 
                  variants={FADE_UP_VARIANTS}
                  className="flex gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800/80 flex items-center justify-center text-neutral-400 group-hover:text-emerald-400 group-hover:border-emerald-950 transition-colors shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-tight">{pillar.title}</h4>
                    <p className="text-xs text-neutral-400 mt-1 leading-relaxed">{pillar.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Showcase Right: Mockup */}
        <div className="lg:col-span-7 w-full flex flex-col">
          <ScrollParallax yRange={[20, -20]}>
            <div className="border border-neutral-900 hover:border-neutral-800/80 bg-neutral-950/50 backdrop-blur-md rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.3)] transition-all duration-300 overflow-hidden flex flex-col min-h-[440px]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-900 bg-neutral-950/40">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
                <span className="text-[10px] text-neutral-600 font-mono ml-4 select-none">agriq-procure-ledger</span>
              </div>
              <div className="text-[9px] text-emerald-400 font-mono font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/15">
                LIVE_FEED
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider text-left">Recent Procurement Batches</div>
                <div className="border border-neutral-900 rounded-xl overflow-hidden bg-neutral-950/20">
                  <div className="grid grid-cols-5 gap-2 px-4 py-2 border-b border-neutral-900 bg-neutral-900/10 text-[9px] font-bold text-neutral-500 text-left">
                    <span>Batch ID</span>
                    <span>Supplier</span>
                    <span>Moisture</span>
                    <span>Rate / Ton</span>
                    <span className="text-right">Payout</span>
                  </div>
                  
                  {[
                    { id: "#AQ-P-9081", farmer: "Anoop Singh", moisture: "12.1%", rate: "$240.50", success: true },
                    { id: "#AQ-P-9080", farmer: "Gurpreet S.", moisture: "13.8%", rate: "$220.00", success: false },
                    { id: "#AQ-P-9079", farmer: "Rajesh Kumar", moisture: "11.9%", rate: "$242.00", success: true },
                  ].map((order, idx) => (
                    <div key={idx} className="grid grid-cols-5 gap-2 px-4 py-3 border-b border-neutral-900/50 hover:bg-neutral-900/10 transition-colors text-xs text-left items-center">
                      <span className="font-mono font-bold text-neutral-300">{order.id}</span>
                      <span className="text-neutral-450">{order.farmer}</span>
                      <span className="font-mono text-neutral-300">{order.moisture}</span>
                      <span className="font-mono text-emerald-400 font-semibold">{order.rate}</span>
                      <div className="text-right">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-semibold ${
                          order.success 
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/15" 
                            : "bg-amber-500/10 text-amber-400 border border-amber-500/15"
                        }`}>
                          {order.success ? "Settled" : "Verifying"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-neutral-900/30 rounded-xl border border-neutral-900 p-4 flex flex-col justify-between text-left">
                  <div className="flex items-center justify-between text-[9px] font-bold text-neutral-500 uppercase tracking-wider">
                    <span>Payment Speed</span>
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="my-2">
                    <div className="text-xl font-bold text-white font-mono">2.4 min</div>
                    <p className="text-[10px] text-neutral-450 mt-1 leading-relaxed">
                      Average payout time from gate weighbridge certification to farmer bank deposit.
                    </p>
                  </div>
                  <div className="w-full bg-neutral-900 h-1.5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-emerald-500" 
                      initial={{ width: "0%" }}
                      whileInView={{ width: "94%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </div>
                </div>

                <div className="bg-neutral-900/30 rounded-xl border border-neutral-900 p-4 flex flex-col justify-between text-left">
                  <div className="flex items-center justify-between text-[9px] font-bold text-neutral-500 uppercase tracking-wider">
                    <span>Quality Multiplier</span>
                    <Award className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="my-2">
                    <div className="text-xl font-bold text-white font-mono">1.18x</div>
                    <p className="text-[10px] text-neutral-450 mt-1 leading-relaxed">
                      Pricing bonus index calculated for lot samples containing under 12.0% moisture.
                    </p>
                  </div>
                  <div className="text-[9px] font-mono text-emerald-400/80 bg-emerald-500/10 p-1.5 rounded border border-emerald-500/10">
                    Sourcing Index: GRADE_A_INCENTIVIZED
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-3 border-t border-neutral-900 bg-neutral-950/60 flex items-center justify-between text-[10px] text-neutral-500 font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Ledger API: v1.8 connected
              </span>
              <span>Volume: 1,421 Tons Today</span>
            </div>
          </div>
        </ScrollParallax>
      </div>
      </section>

      {/* 6. IPHY PRODUCT SHOWCASE (ALTERNATING STYLE) */}
      <section className="w-full border-t border-neutral-900/40 py-16 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center text-left relative overflow-hidden px-6 max-w-7xl mx-auto">
        <div className="absolute left-0 bottom-1/4 w-[400px] h-[400px] rounded-full bg-emerald-500/[0.01] blur-[120px] pointer-events-none" />

        {/* Showcase Left: Image Container (Col Span 7) */}
        <div className="lg:col-span-7 w-full flex items-center justify-center">
          <ScrollParallax yRange={[15, -15]}>
            <div className="relative w-full max-w-lg rounded-3xl border border-neutral-900 hover:border-neutral-850 bg-neutral-950/40 p-4 shadow-[0_0_50px_rgba(16,185,129,0.03)] hover:shadow-[0_0_60px_rgba(16,185,129,0.06)] transition-all duration-500 overflow-hidden flex items-center justify-center min-h-[380px] group">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/5 via-transparent to-transparent opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
            <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />

            <motion.img 
              src={iphyDeviceImg} 
              alt="IPhy Spectral Quality Scanner Device" 
              loading="lazy"
              decoding="async"
              className="max-h-[360px] w-auto object-contain rounded-2xl select-none z-10 filter drop-shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            />

            <div className="absolute bottom-6 left-6 flex items-center gap-2 z-15 bg-black/80 px-3 py-1.5 rounded-full border border-neutral-800 text-[9px] text-neutral-450 font-mono">
              <Scan className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>IPHY_DEVICE_ACTIVE</span>
            </div>
          </div>
        </ScrollParallax>
      </div>

        {/* Showcase Right: Text Content and Feature Grid (Col Span 5) */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 backdrop-blur-sm text-xs font-semibold tracking-wider text-emerald-400 select-none">
              PHYSICAL HARDWARE
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white leading-tight">
              Digital grading at the <br className="hidden md:inline" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-100 via-neutral-200 to-neutral-450">
                speed of light.
              </span>
            </h2>
            <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
              IPhy combines multispectral imaging and computer vision to analyze sample quality in seconds, offering instant digital certification directly at the loading docks.
            </p>
          </div>

          {/* 2x2 Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "AI Analysis",
                desc: "Computer vision anomaly detection flags broken grains and foreign matter instantly.",
                icon: BrainCircuit,
              },
              {
                title: "Quality Grading",
                desc: "Categorize sample size spreads, grain color values, and uniform metrics dynamically.",
                icon: Award,
              },
              {
                title: "Moisture Testing",
                desc: "Direct capacitive moisture testing maps storage boundaries to avoid heat mold risks.",
                icon: Droplets,
              },
              {
                title: "Fast Results",
                desc: "Complete Spectral scans and full sample lot reports sync with the cloud in under 30s.",
                icon: Zap,
              }
            ].map((card, i) => {
              const Icon = card.icon
              return (
                <div 
                  key={i} 
                  className="bg-neutral-950/40 border border-neutral-900 rounded-2xl p-5 hover:border-neutral-800/80 hover:bg-neutral-950/60 transition-all duration-300 flex flex-col justify-between group min-h-[160px] shadow-sm"
                >
                  <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-450 group-hover:text-emerald-400 group-hover:border-emerald-950 transition-colors shrink-0">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="mt-4 text-left">
                    <h4 className="text-xs font-bold text-white tracking-tight">{card.title}</h4>
                    <p className="text-[10px] text-neutral-450 mt-1.5 leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 7. AFLAPREDICT PRODUCT SHOWCASE */}
      <section className="w-full border-t border-neutral-900/40 py-16 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center text-left relative overflow-hidden px-6 max-w-7xl mx-auto">
        <div className="absolute right-0 top-1/3 w-[400px] h-[400px] rounded-full bg-amber-500/[0.01] blur-[120px] pointer-events-none" />

        {/* Showcase Left: Copy */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/10 bg-amber-500/5 backdrop-blur-sm text-xs font-semibold tracking-wider text-amber-405 select-none">
              PREDICTIVE AI
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white leading-tight">
              Predict contamination <br className="hidden md:inline" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-100 via-neutral-200 to-neutral-450">
                before it limits margins.
              </span>
            </h2>
            <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
              AflaPredict monitors weather fluctuations and storage conditions to forecast mold and aflatoxin contamination days before biological triggers activate.
            </p>
          </div>

          <motion.div 
            className="space-y-6"
            variants={STAGGER_CONTAINER_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              {
                title: "Microclimate Telemetry Ingestion",
                desc: "Sync with connected IoT silo sensors to track temperature spikes, static load pressures, and relative humidity trends.",
                icon: Thermometer,
              },
              {
                title: "AI Decay Index Forecasting",
                desc: "Run machine learning predictive models mapping moisture curves to grain respiration and mold threat probabilities.",
                icon: TrendingUp,
              },
              {
                title: "Preemptive Mitigation Alerts",
                desc: "Receive immediate SMS/email dispatch recommendations (e.g. aeration triggers, prioritized lot dispatching) to preserve quality grades.",
                icon: ShieldAlert,
              }
            ].map((pillar, i) => {
              const Icon = pillar.icon
              return (
                <motion.div 
                  key={i} 
                  variants={FADE_UP_VARIANTS}
                  className="flex gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800/80 flex items-center justify-center text-neutral-450 group-hover:text-amber-400 group-hover:border-amber-955 transition-colors shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-tight">{pillar.title}</h4>
                    <p className="text-xs text-neutral-400 mt-1 leading-relaxed">{pillar.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Showcase Right: Mockup */}
        <div className="lg:col-span-7 w-full flex flex-col">
          <ScrollParallax yRange={[20, -20]}>
            <div className="border border-neutral-900 hover:border-neutral-800/80 bg-neutral-950/50 backdrop-blur-md rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.3)] transition-all duration-300 overflow-hidden flex flex-col min-h-[440px]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-900 bg-neutral-950/40">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
                <span className="text-[10px] text-neutral-600 font-mono ml-4 select-none">aflapredict-dashboard</span>
              </div>
              <div className="text-[9px] text-amber-400 font-mono font-semibold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/15">
                MODEL_ACTIVE
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              
              {/* Heatmap Grid */}
              <div className="space-y-3">
                <div className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider text-left">Silo Storage Heatmap (Aflatoxin Risk)</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: "Delhi Silo A", temp: "22°C", hum: "52%", risk: "Low", score: 12, color: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" },
                    { id: "Delhi Silo B", temp: "29°C", hum: "78%", risk: "High", score: 84, color: "bg-amber-500/15 border-amber-500/25 text-amber-400" },
                    { id: "Punjab Hub A", temp: "23°C", hum: "58%", risk: "Low", score: 18, color: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" },
                    { id: "Mumbai Port", temp: "27°C", hum: "64%", risk: "Moderate", score: 42, color: "bg-neutral-900 border-neutral-850 text-neutral-450" },
                  ].map((silo, i) => (
                    <div 
                      key={i}
                      onMouseEnter={() => setHoveredSilo(i)}
                      onMouseLeave={() => setHoveredSilo(null)}
                      className={`rounded-xl border p-3 flex flex-col justify-between h-[96px] cursor-pointer transition-all duration-300 hover:-translate-y-0.5 ${silo.color} ${
                        hoveredSilo === i ? "border-neutral-700 bg-neutral-900 shadow-sm" : ""
                      }`}
                    >
                      <div className="text-[9px] font-bold truncate tracking-wider">{silo.id}</div>
                      <div className="text-lg font-bold font-mono text-white mt-1">{silo.score}%</div>
                      <span className="text-[8px] uppercase font-bold tracking-wider opacity-85 mt-1">{silo.risk} Risk</span>
                    </div>
                  ))}
                </div>

                {/* Telemetry Detail Display */}
                <div className="h-[48px] bg-neutral-900/30 rounded-xl border border-neutral-900 flex items-center justify-center p-3 text-[10px] text-neutral-450 font-mono">
                  {hoveredSilo !== null ? (
                    <div className="flex justify-between w-full items-center">
                      <span>Telemetry: {[
                        { id: "Delhi Silo A" }, { id: "Delhi Silo B" }, { id: "Punjab Hub A" }, { id: "Mumbai Port" }
                      ][hoveredSilo].id}</span>
                      <span className="text-neutral-700">|</span>
                      <span>Temp: {[
                        { temp: "22°C" }, { temp: "29°C" }, { temp: "23°C" }, { temp: "27°C" }
                      ][hoveredSilo].temp}</span>
                      <span className="text-neutral-700">|</span>
                      <span>Hum: {[
                        { hum: "52%" }, { hum: "78%" }, { hum: "58%" }, { hum: "64%" }
                      ][hoveredSilo].hum}</span>
                      <span className="text-neutral-700">|</span>
                      <span className={hoveredSilo === 1 ? "text-amber-450" : "text-emerald-450"}>{[
                        { status: "OPTIMAL" }, { status: "WARNING" }, { status: "OPTIMAL" }, { status: "STABLE" }
                      ][hoveredSilo].status}</span>
                    </div>
                  ) : (
                    <span className="text-[9px] text-neutral-600 uppercase tracking-wide">Hover over a storage silo card above to load live sensor details</span>
                  )}
                </div>
              </div>

              {/* Forecast chart */}
              <div className="space-y-3">
                <div className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider text-left">7-Day Decay Forecast Curve</div>
                <div className="bg-neutral-900/10 rounded-xl border border-neutral-900 p-4 h-[120px] flex items-end relative overflow-hidden">
                  <div className="absolute top-[35%] left-0 right-0 h-[1px] border-t border-dashed border-red-500/20 z-10" />
                  <span className="absolute top-[38%] left-4 text-[8px] font-mono text-red-500/50 z-20">CRITICAL_HAZARD_LIMIT (60%)</span>

                  <svg viewBox="0 0 100 40" className="w-full h-full text-amber-500/50 overflow-visible z-15">
                    <motion.path
                      d="M0 38 Q15 36, 30 37 T60 22 T90 12 T100 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.8 }}
                    />
                    <path
                      d="M0 38 Q15 36, 30 37 T60 22 T90 12 T100 8 L100 40 L0 40 Z"
                      fill="url(#silo-amber-gradient)"
                      className="opacity-10"
                    />
                    <defs>
                      <linearGradient id="silo-amber-gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="transparent" />
                      </linearGradient>
                    </defs>
                    <circle cx="100" cy="8" r="2.5" className="fill-amber-400 animate-ping" />
                  </svg>

                  <div className="absolute bottom-2 left-4 right-4 flex justify-between text-[8px] font-mono text-neutral-600">
                    <span>Jun 16 (Today)</span>
                    <span>Jun 19</span>
                    <span>Jun 22 (Forecast)</span>
                  </div>
                </div>
              </div>

            </div>

            <div className="px-6 py-3 border-t border-neutral-900 bg-neutral-950/60 flex items-center justify-between text-[10px] text-neutral-500 font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                Decay Index: ML-MODEL-v3.2 active
              </span>
              <span>Inference: 4.8ms</span>
            </div>
          </div>
        </ScrollParallax>
      </div>
      </section>

      {/* 8. IMPACT STATISTICS SECTION */}
      {/* 8. IMPACT STATISTICS SECTION */}
      <section className="w-full border-t border-neutral-900/40 py-16 md:py-28 flex flex-col items-center text-center relative overflow-hidden px-6 max-w-7xl mx-auto">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-emerald-500/[0.01] blur-[150px] pointer-events-none" />

        <div className="space-y-4 max-w-3xl mx-auto z-10 mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 backdrop-blur-sm text-xs font-semibold tracking-wider text-emerald-400 select-none">
            Proven Results
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white leading-tight">
            Quantifiable value across <br className="hidden md:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-100 to-neutral-450">
              the agricultural value chain.
            </span>
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            By connecting physical assays to digital procurement pipelines, AgriQ drives immediate operational margin improvements.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl z-10"
          variants={STAGGER_CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {[
            {
              end: 99.4,
              decimals: 1,
              suffix: "%",
              label: "Grading Accuracy",
              desc: "AI-driven spectral grain classification accuracy, eliminating bias dispute spreads.",
              icon: Award,
            },
            {
              end: 2.4,
              decimals: 1,
              suffix: " Min",
              label: "Average Settlement",
              desc: "From bridge check-in certification to instant direct-to-bank deposit payouts.",
              icon: Clock,
            },
            {
              end: 100,
              decimals: 0,
              suffix: "%",
              label: "Rejections Reduction",
              desc: "Crop quality degradation losses and gate rejections eliminated via early warnings.",
              icon: Droplets,
            },
            {
              end: 14,
              decimals: 0,
              suffix: "M+",
              prefix: "$",
              label: "Sourcing Savings",
              desc: "Captured procurement optimizations and bulk grade discount recaptures.",
              icon: DollarSign,
            }
          ].map((stat, idx) => {
            const IconComponent = stat.icon
            return (
              <motion.div
                key={idx}
                variants={FADE_UP_VARIANTS}
                className="group relative bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-2xl p-6 transition-all duration-300 overflow-hidden flex flex-col justify-between min-h-[220px] shadow-sm hover:shadow-[0_10px_45px_rgba(0,0,0,0.3)]"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500/0 via-emerald-450/20 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div>
                  <div className="flex items-center justify-between text-neutral-500 group-hover:text-emerald-400/80 transition-colors duration-300">
                    <IconComponent className="w-5 h-5" />
                    <span className="text-[9px] font-mono text-neutral-600 group-hover:text-neutral-550 transition-colors">STAT_0{idx + 1}</span>
                  </div>

                  <div className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mt-6 font-mono">
                    {stat.prefix}
                    <CountUp end={stat.end} decimals={stat.decimals} suffix={stat.suffix} />
                  </div>

                  <h3 className="text-sm font-bold text-neutral-200 mt-4 tracking-tight">
                    {stat.label}
                  </h3>

                  <p className="text-[11px] text-neutral-450 mt-2 leading-relaxed text-left">
                    {stat.desc}
                  </p>
                </div>

                <div className="mt-4 border-t border-neutral-900/50 pt-3 flex items-center justify-between text-[8px] font-mono text-neutral-600">
                  <span>AUDITED: ISO_22000</span>
                  <span className="text-emerald-500/30 group-hover:text-emerald-500/50 transition-colors">● DATA_VERIFIED</span>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </section>

      {/* 8.5. TESTIMONIALS SECTION */}
      <section className="w-full border-t border-neutral-900/40 py-16 md:py-28 flex flex-col items-center text-center relative overflow-hidden px-6 max-w-7xl mx-auto">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-emerald-500/[0.01] blur-[150px] pointer-events-none" />

        <div className="space-y-4 max-w-3xl mx-auto z-10 mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 backdrop-blur-sm text-xs font-semibold tracking-wider text-emerald-400 select-none">
            Ecosystem Trust
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white leading-tight">
            Trusted by FPOs, Advisors, <br className="hidden md:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-100 to-neutral-450">
              and farming communities.
            </span>
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            See how agricultural leaders are scaling their quality operations and procurement settlements with AgriQ.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl z-10">
          {[
            {
              quote: "The AgriQ Procure app is easy to use and very helpful in procurement activities. The IPhy device provided accurate quality testing, and I am satisfied with the service and support. I strongly recommend this platform to others in agriculture.",
              author: "Satyendra Kumar Singh",
              role: "BOD, Parsara FPO",
              avatarInitials: "SS"
            },
            {
              quote: "As a Farm Advisor, I found the AgriQ Procure app useful and effective. The IPhy device gave accurate quality test results, and the team's support was reliable. I would recommend this platform to my colleagues and other FPOs.",
              author: "Dinesh Maurya",
              role: "FA, Sehgal Foundation",
              avatarInitials: "DM"
            },
            {
              quote: "The AgriQ Procure app and IPhy device together have been very helpful for our work. The reports are easy to understand and the support from the Froots team is excellent. I would definitely recommend this solution to other farmer groups.",
              author: "Ranjeet Singh",
              role: "BOD, Korapur FPO",
              avatarInitials: "RS"
            }
          ].map((t, idx) => (
            <motion.div
              key={idx}
              className="group relative bg-neutral-950/40 border border-neutral-900 hover:border-neutral-805 rounded-2xl p-6 sm:p-8 text-left transition-all duration-300 flex flex-col justify-between min-h-[280px] shadow-[0_4px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_10px_45px_rgba(0,0,0,0.3)]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500/0 via-emerald-450/20 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-emerald-400">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-900/60 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-[10px] font-mono font-bold text-emerald-400">
                  {t.avatarInitials}
                </div>
                <div>
                  <div className="text-xs font-bold text-white">{t.author}</div>
                  <div className="text-[10px] text-neutral-500 font-mono mt-0.5">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 9. PREMIUM FINAL CTA SECTION */}
      <section className="w-full border-t border-neutral-900/40 py-16 md:py-28 flex flex-col items-center justify-center text-center relative overflow-hidden px-6 max-w-7xl mx-auto">
        <motion.div 
          className="w-full max-w-4xl bg-gradient-to-b from-neutral-950 via-neutral-900/20 to-neutral-950 border border-neutral-900 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden shadow-[0_0_100px_rgba(16,185,129,0.02)] flex flex-col items-center gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-emerald-500/[0.02] blur-[150px] pointer-events-none" />
          <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white leading-tight z-10 max-w-2xl">
            Ready to modernize agricultural <br className="hidden md:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">
              quality management?
            </span>
          </h2>

          <p className="text-neutral-400 text-sm md:text-base leading-relaxed z-10 max-w-lg">
            Join leading agricultural enterprises optimizing their supply chain quality spreads, procurement latency, and profit margins.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto z-10">
            <Button
              size="lg"
              className="bg-white text-black hover:bg-neutral-200 font-semibold rounded-full px-8 py-6 text-sm shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300 group flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              Book Demo
              <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-0.5 transition-transform duration-300" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-neutral-800 bg-black/40 hover:bg-neutral-900/60 hover:text-white text-neutral-300 rounded-full px-8 py-6 text-sm w-full sm:w-auto"
            >
              Contact Us
            </Button>
          </div>
        </motion.div>
      </section>

    </div>
  )
}
