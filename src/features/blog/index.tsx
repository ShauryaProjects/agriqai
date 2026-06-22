import SEO from "@/components/seo/SEO"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  ArrowRight, 
  Search, 
  Mail, 
  Check, 
  Sparkles, 
  Clock, 
  Database, 
  TrendingUp, 
  Layers, 
  Globe, 
  Award,
  X,
  BookOpen,
  Share2,
  Copy,
  ChevronRight,
  Calendar,
  User,
  Filter
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface ArticleContentSection {
  title: string
  body: string
  code?: string
  table?: Array<Record<string, string>>
}

interface Article {
  id: string
  title: string
  category: "Agricultural Quality" | "AI in Agriculture" | "Procurement" | "Traceability" | "Risk Prediction"
  type: "Whitepaper" | "Technical Paper" | "Playbook" | "Guide"
  description: string
  readTime: string
  date: string
  icon: React.ComponentType<{ className?: string }>
  author: {
    name: string
    role: string
    initials: string
    gradient: string
  }
  content: {
    introduction: string
    sections: ArticleContentSection[]
    keyTakeaways: string[]
  }
}

const FEATURED_ARTICLE: Article = {
  id: "featured",
  title: "The Future of Agricultural Sourcing: Scaling AI Quality Controls",
  category: "AI in Agriculture",
  type: "Whitepaper",
  description: "How multi-spectral NIR sensors and convolutional networks are digitizing farm-gate transaction checking, reducing disputes, and automating settlements.",
  readTime: "6 min read",
  date: "June 14, 2026",
  icon: Sparkles,
  author: {
    name: "Dr. Elena Rostova",
    role: "Chief Science Officer",
    initials: "ER",
    gradient: "from-emerald-500 to-teal-500"
  },
  content: {
    introduction: "In modern food logistics, testing agricultural commodities at the exact point of transfer—the 'farm-gate'—is critical. Traditional workflows rely on visual inspection, which suffers from cognitive bias and limited throughput. By combining multi-spectral Near-Infrared (NIR) analysis with advanced convolutional neural networks, AgriQ is digitizing physical crop inspection to achieve objective, certified grading in under 30 seconds.",
    sections: [
      {
        title: "1. The Hardware & Sensor Fusion Layer",
        body: "Our handheld devices utilize solid-state micro-spectrometers alongside high-resolution macro-imagers. The spectrometer gathers light-absorbance profiles across the 780nm to 2500nm spectral bands, targeting water activity, gluten, and starch density. Concurrently, the imager takes polarized, high-frequency frames to capture grain geometry and count discoloration metrics.",
        code: `// Initializing AgriQ Scanner Hardware Interface\nconst scanner = new AgriQHardwareController({\n  port: "/dev/ttyUSB0",\n  baudRate: 115200,\n  sensorMode: "spectral-imager-fusion"\n});\n\nawait scanner.calibrate({ target: "white-reference" });\nconsole.log("Hardware ready for grain sample scan.");`
      },
      {
        title: "2. The Deep Learning Grading Pipeline",
        body: "The processed imager frames are sent to a locally-run convolutional model trained on over 5 million graded kernels. The network classifies each grain segment into categorized bins: sound grain, broken kernels, foreign organic material, or mold-contaminated kernels.",
        table: [
          { Parameter: "Inference Time", "CPU Execution": "120ms", "NPU Accelerator": "18ms", Target: "< 50ms" },
          { Parameter: "Sizing Deviation", "CPU Execution": "±0.12mm", "NPU Accelerator": "±0.04mm", Target: "±0.05mm" },
          { Parameter: "Grading Accuracy", "CPU Execution": "95.6%", "NPU Accelerator": "98.2%", Target: "> 98.0%" }
        ]
      },
      {
        title: "3. Direct Ledger & Financial Integration",
        body: "Once grading concludes, the sample metrics are signed, hashed, and uploaded directly to the local procurement register. Smart contracts evaluate the graded quality criteria against pre-agreed pricing matrices, automatically dispersing mobile money payouts directly to the farmer."
      }
    ],
    keyTakeaways: [
      "Objective, multi-spectral grading reduces transaction times by 80%.",
      "On-device neural inference guarantees zero-connectivity operations in rural centers.",
      "Instant settlement links quality records directly to transparent pricing matrix models."
    ]
  }
}

const ARTICLES: Article[] = [
  {
    id: "art1",
    title: "Eliminating Moisture Decay in Commercial Grain Silos",
    category: "Risk Prediction",
    type: "Technical Paper",
    description: "Strategies for integrating temperature and ambient relative humidity telemetry feeds to prevent mold build-ups.",
    readTime: "8 min read",
    date: "June 10, 2026",
    icon: TrendingUp,
    author: {
      name: "Marcus Thorne",
      role: "IoT Engineering Lead",
      initials: "MT",
      gradient: "from-blue-500 to-indigo-500"
    },
    content: {
      introduction: "Moisture is the primary catalyst for post-harvest loss in grain silos. High moisture levels combine with thermal energy to create micro-climates where mold (primarily Aspergillus) thrives. This article details the mathematical modeling and sensor arrays needed to preemptively calculate biological risk indices.",
      sections: [
        {
          title: "1. The Physics of Silo Microclimates",
          body: "Solar radiation warms the outer walls of a silo during the day, while cooling winds chill it at night. This thermal disparity creates convection currents. Warm air rises through the grain mass, carrying moisture upward. When this air hits the cold head-space, condensation occurs, dripping water back onto the grain crown and creating high-moisture spoil zones."
        },
        {
          title: "2. The Equilibrium Moisture Content (EMC) Equation",
          body: "To gauge if grain is absorbing or releasing moisture, we calculate Equilibrium Moisture Content (EMC) using modified Henderson-Chung equations. This requires continuous relative humidity (RH) and temperature readings.",
          code: `// Equilibrium Moisture Content (EMC) Calculation\nfunction calculateEMC(tempC: number, relativeHumidity: number) {\n  const RH = relativeHumidity / 100;\n  // Constants for Yellow Corn\n  const A = 1.1e-5;\n  const B = 4.385e-2;\n  const C = 1.637;\n  \n  const emc = Math.pow(-Math.log(1 - RH) / (A * (tempC + C)), 1 / B);\n  return emc.toFixed(2);\n}`
        },
        {
          title: "3. Automated Aeration and Mitigation Controls",
          body: "Rather than running ventilation fans continuously (which may introduce humid ambient air and worsen dampness), controllers utilize dry-bulb calculations to activate fans only when external air has drying potential.",
          table: [
            { "Ambient Temp": "18°C", "Ambient RH": "50%", "Grain Temp": "24°C", "Action Trigger": "Start Fans (Drying Potential)" },
            { "Ambient Temp": "22°C", "Ambient RH": "92%", "Grain Temp": "24°C", "Action Trigger": "Hold Fans (High Ambient Moisture)" },
            { "Ambient Temp": "10°C", "Ambient RH": "70%", "Grain Temp": "24°C", "Action Trigger": "Start Fans (Cooling Potential)" }
          ]
        }
      ],
      keyTakeaways: [
        "Vertical sensor cables are required every 4 meters to capture heat stratification.",
        "EMC tracking prevents mold incubation by keeping water activity below 0.65.",
        "Aeration automation cuts electricity consumption by 45% compared to timed systems."
      ]
    }
  },
  {
    id: "art2",
    title: "FPO Onboarding Playbook: Scaling Digital Ledgers",
    category: "Procurement",
    type: "Playbook",
    description: "Best practices for training farmer cooperatives on mobile payout rails and crop weighbridge logs.",
    readTime: "5 min read",
    date: "June 08, 2026",
    icon: Layers,
    author: {
      name: "Amina Al-Mansoor",
      role: "Head of Field Operations",
      initials: "AA",
      gradient: "from-amber-500 to-orange-500"
    },
    content: {
      introduction: "Scaling digital procurement relies heavily on Farmer Producer Organizations (FPOs). Introducing ledger software in rural districts is a human challenge as much as a technological one. This playbook details structured onboarding, offline data synchronization, and Bluetooth weighbridge integration.",
      sections: [
        {
          title: "1. Resolving the Connectivity Gap",
          body: "Rural collection centers frequently lack stable 4G connections. The AgriQ field application is designed around a local-first SQLite database that caches transactions locally, automatically syncing to the cloud ledger whenever a signal is restored."
        },
        {
          title: "2. Integrating Bluetooth Weighbridges",
          body: "Manual scale entry is the most common vector for transcription errors and volume disputes. By interfacing directly with industrial weighbridge scales over Bluetooth Low Energy (BLE), weight records are locked the moment a reading stabilizes.",
          code: `// Bluetooth Weighbridge Scale Listener\nnavigator.bluetooth.requestDevice({\n  filters: [{ services: ['weight_measurement'] }]\n}).then(device => {\n  console.log(\`Connected to Scale: \${device.name}\`);\n  // Stream scale data directly to immutable transaction logs\n});`
        }
      ],
      keyTakeaways: [
        "Offline-first databases prevent operations halts during network outages.",
        "Direct hardware integration closes the loop on transcription errors.",
        "Farmer payouts processed via mobile money increase aggregate trust levels."
      ]
    }
  },
  {
    id: "art3",
    title: "NIR Reflection vs Wet Chemical Assays",
    category: "Agricultural Quality",
    type: "Guide",
    description: "A technical comparison of field-portable spectroscopic scanning against standard laboratory control tests.",
    readTime: "10 min read",
    date: "June 04, 2026",
    icon: Award,
    author: {
      name: "Dr. Elena Rostova",
      role: "Chief Science Officer",
      initials: "ER",
      gradient: "from-emerald-500 to-teal-500"
    },
    content: {
      introduction: "For decades, wet chemical analysis (such as Kjeldahl for protein, Soxhlet for oil, and oven drying for moisture) has been the benchmark for grain testing. However, these methods are slow, hazardous, and require specialized lab environments. Near-Infrared (NIR) reflection offers a fast, chemical-free alternative.",
      sections: [
        {
          title: "1. Understanding Near-Infrared Spectroscopy",
          body: "NIR operates by shining specific wavelengths of light into a sample and capturing the backscattered rays. The energy levels in these wavelengths excite vibrational overtones in molecules containing hydrogen bonds (C-H, O-H, N-H). By decoding this absorption profile, the concentration of macro-nutrients is mapped instantly."
        },
        {
          title: "2. Performance Comparison Matrix",
          body: "While laboratory wet chemistry provides highly precise individual compound measurements, it cannot be run at high frequency. Portable NIR devices deliver high-throughput scanning at the farm-gate.",
          table: [
            { Metric: "Test Duration", "Wet Chemistry": "4 - 24 hours", "Portable NIR": "30 seconds" },
            { Metric: "Cost per Sample", "Wet Chemistry": "$45.00", "Portable NIR": "< $0.05" },
            { Metric: "Reagents Required", "Wet Chemistry": "Sulfuric Acid, Solvents", "Portable NIR": "None" },
            { Metric: "Operator Skill", "Wet Chemistry": "Lab Technician", "Portable NIR": "Field Agent" }
          ]
        }
      ],
      keyTakeaways: [
        "NIR spectroscopy allows testing of 100% of incoming batches rather than tiny random samples.",
        "Calibration models must be updated seasonally to adapt to crop strain genetics.",
        "Chemical assay controls remain necessary to calibrate spectrometer baselines."
      ]
    }
  },
  {
    id: "art4",
    title: "Cryptographic Batch Sealing: Securing Export Audits",
    category: "Traceability",
    type: "Guide",
    description: "How to anchor lot certificates to decentralized logs to satisfy phytosanitary customs inspections.",
    readTime: "7 min read",
    date: "May 28, 2026",
    icon: Globe,
    author: {
      name: "Devon Vance",
      role: "Security Architect",
      initials: "DV",
      gradient: "from-purple-500 to-pink-500"
    },
    content: {
      introduction: "Export logistics is rife with verification bottlenecks. Phytosanitary certificates, origin declarations, and chemical logs are typically paper-based or siloed, making them targetable for fraud. By anchoring batch files cryptographically to public logs, we establish tamper-proof trade records.",
      sections: [
        {
          title: "1. The Anatomy of a Cryptographic Seal",
          body: "When grain is packed at an elevator, the final quality scan, weight record, and source GPS coordinates are compiled into a JSON metadata payload. This payload is hashed using SHA-256, and the resulting digest is signed with the elevator's private key and written to a secure public ledger."
        },
        {
          title: "2. Code Execution Sample",
          body: "We implement dynamic QR codes printed on physical container tags. Customs agents scan these tags to fetch metadata and verify that the content has not been altered since sealing.",
          code: `// Cryptographic Seal Verification Protocol\nimport { createVerify } from "crypto";\n\nfunction verifyBatchSeal(metadataPayload: string, signature: string, publicKey: string) {\n  const verifier = createVerify("sha256");\n  verifier.update(metadataPayload);\n  const isVerified = verifier.verify(publicKey, signature, "hex");\n  console.log(\`Seal Authenticity: \${isVerified ? "VALID" : "COMPROMISED"}\`);\n  return isVerified;\n}`
        }
      ],
      keyTakeaways: [
        "Cryptographic sealing eliminates paper forging and custom delays.",
        "Physical tamper-evident NFC/QR tags bridge digital ledgers with physical logistics.",
        "Importers gain end-to-end lineage data directly for ESG audits."
      ]
    }
  },
  {
    id: "art5",
    title: "Mold Contamination: Silo Warning Limit Triggers",
    category: "Risk Prediction",
    type: "Technical Paper",
    description: "An analysis of biological growth thresholds, mold radars index, and optimal ventilation schedules.",
    readTime: "9 min read",
    date: "May 22, 2026",
    icon: Clock,
    author: {
      name: "Marcus Thorne",
      role: "IoT Engineering Lead",
      initials: "MT",
      gradient: "from-blue-500 to-indigo-500"
    },
    content: {
      introduction: "Mold germination represents a critical threshold in grain storage. Once mold begins to grow, biological respiration accelerates, generating heat and water, which further accelerates mold spread. Early warning detection is critical to intervene before grain is ruined.",
      sections: [
        {
          title: "1. Biological Germination Thresholds",
          body: "For key agricultural molds, growth is mapped as a function of temperature and water activity (aw). Water activity is directly related to the moisture content of the grain. If grain is stored at 14% moisture, water activity is around 0.65, which is safe. However, if moisture rises to 16%, water activity reaches 0.75, allowing mold to grow rapidly."
        },
        {
          title: "2. Calculating Mold Proliferation Risk",
          body: "Our prediction model runs real-time assessments, generating an active danger index based on localized silo conditions. Once this index crosses a designated warning line, alerts are dispatched to operators.",
          table: [
            { "Water Activity (aw)": "< 0.65", "Temperature (°C)": "Any", Risk: "Safe (No Growth Possible)" },
            { "Water Activity (aw)": "0.70 - 0.75", "Temperature (°C)": "> 22°C", Risk: "Warning (Germination in 14 days)" },
            { "Water Activity (aw)": "> 0.80", "Temperature (°C)": "> 25°C", Risk: "Danger (Germination in 3 days)" }
          ]
        }
      ],
      keyTakeaways: [
        "Carbon dioxide (CO2) monitoring serves as an early indicator of grain respiration.",
        "Ventilation triggers must account for dew point margins to avoid condensing water inside the silo.",
        "Automated alerts prompt silo managers to rotate grains before mold clusters form."
      ]
    }
  },
  {
    id: "art6",
    title: "AI Kernel Sizing & Discoloration Classification",
    category: "AI in Agriculture",
    type: "Guide",
    description: "A study on deep learning image segmentation models for physical crop damage categorization.",
    readTime: "5 min read",
    date: "May 15, 2026",
    icon: Database,
    author: {
      name: "Rajesh K.",
      role: "Lead ML Engineer",
      initials: "RK",
      gradient: "from-rose-500 to-red-500"
    },
    content: {
      introduction: "Visual quality assessment of grains has long been limited to manual visual inspections. In this technical brief, we look at the computer vision architectures used to segment, isolate, and evaluate thousands of grain kernels per minute.",
      sections: [
        {
          title: "1. The Segmentation Framework",
          body: "We implement an optimized Mask R-CNN network running on embedded Edge TPUs. The model takes incoming camera frames, segments individual grain boundaries, and calculates dimensions (length, width, aspect ratio) for every kernel."
        },
        {
          title: "2. Discoloration Detection in L*a*b* Color Space",
          body: "Unlike RGB color space, which is highly sensitive to variations in lighting, the L*a*b* color space separates lightness (L) from color channels (a, b). This allows the vision model to detect heat-damaged (dark brown) and mold-affected (greenish-white) kernels under variable ambient lighting.",
          code: `// Grain Color Classification Algorithm\nfunction detectDiscoloration(L: number, a: number, b: number) {\n  // Threshold bounds for sound grain vs heat damage\n  const isHeatDamaged = L < 45 && a > 8 && b < 15;\n  const isMoldy = b < 5 && a < -3;\n  \n  if (isHeatDamaged) return "HEAT_DAMAGED";\n  if (isMoldy) return "MOLD_AFFECTED";\n  return "SOUND_GRAIN";\n}`
        }
      ],
      keyTakeaways: [
        "Segmentation networks isolate overlapping grains to ensure accurate sizing.",
        "L*a*b* color filtering minimizes false-positive grades from shifting shadows.",
        "Real-time sorting outputs can direct mechanical separators at the intake hopper."
      ]
    }
  }
]

const CATEGORIES = [
  "All",
  "Agricultural Quality",
  "AI in Agriculture",
  "Procurement",
  "Traceability",
  "Risk Prediction"
]

function SpotlightCard({ 
  children, 
  onClick, 
  className = "" 
}: { 
  children: React.ReactNode
  onClick?: () => void
  className?: string 
}) {
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className={`group relative overflow-hidden bg-neutral-950/35 border border-neutral-900/80 hover:border-emerald-500/25 rounded-2xl p-6 flex flex-col justify-between text-left min-h-[250px] transition-all duration-300 cursor-pointer ${className}`}
    >
      {/* Spotlight Circle */}
      {isHovered && (
        <div
          className="absolute pointer-events-none rounded-full blur-[85px] z-0"
          style={{
            width: "160px",
            height: "160px",
            background: "radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, transparent 70%)",
            left: `${coords.x - 80}px`,
            top: `${coords.y - 80}px`,
          }}
        />
      )}
      <div className="relative z-10 w-full h-full flex flex-col justify-between flex-1">
        {children}
      </div>
    </div>
  )
}

const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <button
      onClick={handleCopy}
      className="p-1.5 rounded-md border border-neutral-800 bg-neutral-900/80 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all flex items-center gap-1 focus:outline-none cursor-pointer"
      title="Copy code snippet"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-450" />
          <span className="text-[9px] font-mono uppercase font-bold text-emerald-450">Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          <span className="text-[9px] font-mono uppercase font-bold">Copy</span>
        </>
      )}
    </button>
  )
}

const ShareButton = ({ articleId }: { articleId: string }) => {
  const [shared, setShared] = useState(false)

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation()
    try {
      const mockUrl = `${window.location.origin}/blog?article=${articleId}`
      await navigator.clipboard.writeText(mockUrl)
      setShared(true)
      setTimeout(() => setShared(false), 2000)
    } catch (err) {
      console.error("Failed to share: ", err)
    }
  }

  return (
    <button
      onClick={handleShare}
      className="px-4 py-2 rounded-full border border-neutral-900 bg-neutral-950 hover:bg-neutral-900 hover:text-white text-neutral-400 transition-colors flex items-center gap-1.5 text-xs font-mono font-bold focus:outline-none cursor-pointer"
    >
      {shared ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-emerald-400">Link Copied</span>
        </>
      ) : (
        <>
          <Share2 className="w-3.5 h-3.5" />
          <span>Copy Link</span>
        </>
      )}
    </button>
  )
}

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isHoveredFeatured, setIsHoveredFeatured] = useState(false)
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (selectedArticle) {
      setTimeout(() => {
        closeButtonRef.current?.focus()
      }, 100)
    }
  }, [selectedArticle])

  // Prevent background scroll when reading article
  useEffect(() => {
    if (selectedArticle) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [selectedArticle])

  // Keypress handler to close reader
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedArticle(null)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  // Filter articles based on search query and category
  const filteredArticles = ARTICLES.filter((article) => {
    const matchesCategory = selectedCategory === "All" || article.category === selectedCategory
    const matchesSearch = 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // Handle newsletter subscription
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes("@")) return
    setIsSubscribed(true)
    setEmail("")
  }

  const handleDrawerScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget
    const scrollHeight = target.scrollHeight - target.clientHeight
    if (scrollHeight > 0) {
      setScrollProgress((target.scrollTop / scrollHeight) * 100)
    }
  }

  return (
    <div className="flex flex-col w-full">
      <SEO 
        title="Resources & Knowledge Hub" 
        description="Browse user guides, research studies, industry analysis, and expert articles on agricultural quality, AI in procurement, and traceability." 
        canonicalUrl="/blog"
      />
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[40vh] flex flex-col justify-center items-center pt-28 pb-16 md:pt-36 md:pb-28 overflow-hidden border-b border-neutral-900/60">
        
        {/* Subtle grid background */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="absolute top-[-10%] left-[50%] -translate-x-[50%] w-[600px] h-[300px] rounded-full bg-emerald-500/[0.03] blur-[90px] pointer-events-none" />

        <div className="relative z-10 text-center max-w-4xl space-y-6 px-6">
          <motion.div 
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 backdrop-blur-sm text-xs font-semibold tracking-wider text-emerald-450 select-none"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
            <span className="flex items-center gap-1 font-mono uppercase">
              AgriQ Knowledge Hub
            </span>
          </motion.div>

          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1] max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Resources & Insights
          </motion.h1>

          <motion.p 
            className="text-neutral-400 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Deep dives, technical briefs, and guides on agricultural quality intelligence.
          </motion.p>
        </div>
      </section>

      {/* 2. FEATURED ARTICLE SECTION */}
      <section className="relative w-full max-w-5xl mx-auto py-16 md:py-28">
        <motion.div 
          onClick={() => setSelectedArticle(FEATURED_ARTICLE)}
          className="group relative bg-neutral-950/45 border border-neutral-900 rounded-3xl p-6 md:p-8 overflow-hidden flex flex-col lg:flex-row gap-8 items-center text-left cursor-pointer hover:border-emerald-500/20 transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          onMouseEnter={() => setIsHoveredFeatured(true)}
          onMouseLeave={() => setIsHoveredFeatured(false)}
        >
          {/* Accent border glow */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
          <div className="absolute inset-0 bg-emerald-500/[0.005] pointer-events-none" />

          {/* Featured Copy (Left) */}
          <div className="lg:w-[60%] space-y-6">
            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/15 text-emerald-400 font-bold uppercase">
                {FEATURED_ARTICLE.type}
              </span>
              <span className="text-neutral-500 font-bold">{FEATURED_ARTICLE.date}</span>
              <span className="text-neutral-700">•</span>
              <span className="text-neutral-500 font-bold">{FEATURED_ARTICLE.readTime}</span>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight group-hover:text-emerald-400 transition-colors">
                {FEATURED_ARTICLE.title}
              </h2>
              <p className="text-neutral-400 text-sm leading-relaxed pt-1">
                {FEATURED_ARTICLE.description}
              </p>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${FEATURED_ARTICLE.author.gradient} flex items-center justify-center text-[9px] font-bold text-black`}>
                  {FEATURED_ARTICLE.author.initials}
                </div>
                <span className="text-[11px] font-mono text-neutral-400">{FEATURED_ARTICLE.author.name}</span>
              </div>
              <span className="text-neutral-700 font-bold">•</span>
              <Button
                variant="outline"
                className="border-neutral-900 bg-black/40 hover:bg-neutral-900/80 hover:text-white text-neutral-400 rounded-full px-4 py-2 h-8 text-[10px] font-mono group/btn flex items-center gap-1 cursor-pointer"
              >
                <span>Read Technical Article</span>
                <motion.span
                  animate={{ x: isHoveredFeatured ? 3 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  <ArrowRight className="w-3 h-3 text-neutral-500 group-hover/btn:text-white" />
                </motion.span>
              </Button>
            </div>
          </div>

          {/* Abstract SVG Neural-Crop Art (Right) */}
          <div className="lg:w-[40%] aspect-[4/3] w-full border border-neutral-900/60 bg-neutral-900/20 rounded-2xl p-4 overflow-hidden flex items-center justify-center relative select-none">
            
            {/* Grid overlay */}
            <div 
              className="absolute inset-0 opacity-[0.05] pointer-events-none"
              style={{
                backgroundImage: "linear-gradient(to right, #808080 1px, transparent 1px), linear-gradient(to bottom, #808080 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
            />

            <svg viewBox="0 0 400 250" className="w-full h-full relative z-10" fill="none">
              {/* Grid Background */}
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />

              {/* Glow effects */}
              <defs>
                <linearGradient id="laserGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0"/>
                  <stop offset="50%" stopColor="#10b981" stopOpacity="0.8"/>
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Left: Input Grains */}
              <g transform="translate(35, 55)">
                <text x="0" y="-15" fill="#525252" fontSize="9" fontFamily="monospace" fontWeight="bold">INPUT: RAW GRAIN SCAN</text>
                {/* Grains */}
                <circle cx="15" cy="20" r="10" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" strokeWidth="1" />
                <circle cx="45" cy="25" r="9" fill="rgba(239, 68, 68, 0.08)" stroke="#ef4444" strokeWidth="1" />
                <circle cx="20" cy="55" r="11" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" strokeWidth="1" />
                <circle cx="50" cy="60" r="10" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" strokeWidth="1" />
                <circle cx="25" cy="95" r="9.5" fill="rgba(245, 158, 11, 0.08)" stroke="#f59e0b" strokeWidth="1" />
                <circle cx="55" cy="90" r="10" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" strokeWidth="1" />
              </g>

              {/* Middle: Neural Net Scan Area */}
              <g transform="translate(155, 45)">
                {/* Neural Layer lines */}
                <path d="M 0,45 L 80,15" stroke="rgba(16,185,129,0.12)" strokeWidth="1" />
                <path d="M 0,45 L 80,65" stroke="rgba(16,185,129,0.12)" strokeWidth="1" />
                <path d="M 0,45 L 80,115" stroke="rgba(16,185,129,0.12)" strokeWidth="1" />
                
                <path d="M 0,95 L 80,15" stroke="rgba(16,185,129,0.12)" strokeWidth="1" />
                <path d="M 0,95 L 80,65" stroke="rgba(16,185,129,0.12)" strokeWidth="1" />
                <path d="M 0,95 L 80,115" stroke="rgba(16,185,129,0.12)" strokeWidth="1" />

                <path d="M 0,145 L 80,15" stroke="rgba(16,185,129,0.12)" strokeWidth="1" />
                <path d="M 0,145 L 80,65" stroke="rgba(16,185,129,0.12)" strokeWidth="1" />
                <path d="M 0,145 L 80,115" stroke="rgba(16,185,129,0.12)" strokeWidth="1" />

                {/* Nodes */}
                <circle cx="0" cy="45" r="4.5" fill="#10b981" filter="url(#glow)" />
                <circle cx="0" cy="95" r="4.5" fill="#10b981" />
                <circle cx="0" cy="145" r="4.5" fill="#10b981" />
                
                <circle cx="80" cy="15" r="3.5" fill="#34d399" />
                <circle cx="80" cy="65" r="3.5" fill="#34d399" />
                <circle cx="80" cy="115" r="3.5" fill="#34d399" />
                
                <text x="0" y="-5" fill="#525252" fontSize="9" fontFamily="monospace" fontWeight="bold">CONV_NET_GRADERS</text>
              </g>

              {/* Scanning Laser Line */}
              <motion.rect 
                x="105" 
                y="35" 
                width="12" 
                height="160" 
                fill="url(#laserGrad)"
                animate={{ x: [105, 250, 105] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              />

              {/* Right: Output Analytics */}
              <g transform="translate(280, 55)">
                <text x="0" y="-15" fill="#525252" fontSize="9" fontFamily="monospace" fontWeight="bold">OUTPUT: GRADE.A</text>
                
                {/* Stat 1 */}
                <rect x="0" y="10" width="85" height="24" rx="4" fill="rgba(16, 185, 129, 0.04)" stroke="rgba(16, 185, 129, 0.15)" />
                <text x="8" y="25" fill="#10b981" fontSize="10" fontFamily="monospace" fontWeight="bold">98.2% PURE</text>

                {/* Stat 2 */}
                <rect x="0" y="42" width="85" height="24" rx="4" fill="rgba(255, 255, 255, 0.02)" stroke="rgba(255, 255, 255, 0.06)" />
                <text x="8" y="57" fill="#888888" fontSize="9" fontFamily="monospace">MOIST: 12.4%</text>

                {/* Stat 3 */}
                <rect x="0" y="74" width="85" height="24" rx="4" fill="rgba(255, 255, 255, 0.02)" stroke="rgba(255, 255, 255, 0.06)" />
                <text x="8" y="89" fill="#888888" fontSize="9" fontFamily="monospace">AFLA: &lt; 2 PPB</text>
              </g>
            </svg>
          </div>

        </motion.div>
      </section>

      {/* 3. SEARCH & CATEGORIES SECTION */}
      <section className="relative w-full max-w-5xl mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 border-b border-neutral-900/60 pb-6 mb-12">
        
        {/* Horizontal Category scroll */}
        <div className="flex items-center overflow-x-auto pb-2 md:pb-0 scrollbar-none shrink-0 max-w-full md:max-w-[70%]">
          <div className="flex items-center gap-2 text-neutral-450 mr-2.5 shrink-0">
            <Filter className="w-3.5 h-3.5" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider hidden sm:inline">Filters:</span>
          </div>
          <div className="flex items-center gap-1.5">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className="relative px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-wider uppercase whitespace-nowrap transition-colors duration-300 cursor-pointer focus:outline-none"
                  style={{ color: isActive ? "#34d399" : "#737373" }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCategoryBackground"
                      className="absolute inset-0 bg-emerald-500/10 border border-emerald-500/20 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Search Input bar */}
        <div className="relative flex-1 max-w-full md:max-w-[300px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search resources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-12 py-2 bg-neutral-950/40 border border-neutral-900 rounded-full text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500/30 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-350 text-[10px] font-mono font-bold uppercase tracking-wider focus:outline-none cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

      </section>

      {/* 4. ARTICLE GRID SECTION */}
      <section className="relative w-full max-w-5xl mx-auto py-16 md:py-28">
        
        <div className="w-full min-h-[300px]">
          {filteredArticles.length > 0 ? (
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full"
              layout
            >
              <AnimatePresence mode="popLayout">
                {filteredArticles.map((article) => {
                  const IconComponent = article.icon
                  return (
                    <motion.div
                      key={article.id}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4 }}
                    >
                      <SpotlightCard onClick={() => setSelectedArticle(article)}>
                        <div className="space-y-4 w-full">
                          <div className="flex justify-between items-center text-[9px] font-mono text-neutral-550 font-bold uppercase tracking-wider">
                            <span className="px-2 py-0.5 rounded-md border border-neutral-900 bg-neutral-950 text-neutral-400">
                              {article.type}
                            </span>
                            <span>{article.readTime}</span>
                          </div>

                          <div className="space-y-2">
                            <h3 className="text-base font-bold text-white group-hover:text-emerald-450 transition-colors duration-300 leading-snug">
                              {article.title}
                            </h3>
                            <p className="text-neutral-400 text-xs leading-relaxed line-clamp-3">
                              {article.description}
                            </p>
                          </div>
                        </div>

                        <div className="pt-6 mt-4 border-t border-neutral-900/60 w-full flex items-center justify-between text-[10px] font-mono">
                          <div className="flex items-center gap-2 text-neutral-500 font-bold">
                            <IconComponent className="w-3.5 h-3.5 text-neutral-450" />
                            <span>{article.date}</span>
                          </div>
                          <span className="text-emerald-400 opacity-0 group-hover:opacity-100 translate-x-[-4px] group-hover:translate-x-0 transition-all duration-300 font-bold">
                            READ NOW →
                          </span>
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div 
              className="flex flex-col items-center justify-center py-20 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="w-12 h-12 rounded-full border border-neutral-900 bg-neutral-950/40 flex items-center justify-center text-neutral-500 mb-4">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">No resources found</h3>
              <p className="text-xs text-neutral-500 mt-1 max-w-xs">
                We couldn't find any articles matching your search query. Try clearing your filters or testing another category.
              </p>
            </motion.div>
          )}
        </div>

      </section>

      {/* 5. NEWSLETTER CTA SECTION */}
      <section className="relative w-full max-w-4xl mx-auto py-16 md:py-28">
        <motion.div 
          className="relative overflow-hidden rounded-3xl border border-neutral-900 bg-neutral-950/45 p-12 md:p-16 text-center shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          {/* Backlight glow */}
          <div className="absolute inset-0 bg-emerald-500/[0.012] blur-3xl rounded-full pointer-events-none" />
          
          <div 
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, #34d399 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 text-xs font-semibold tracking-wider text-emerald-450 uppercase font-mono">
              Technical Briefs
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Get Quality Intelligence in Your Inbox
            </h2>

            <p className="text-neutral-400 text-sm md:text-base max-w-md mx-auto leading-relaxed">
              Subscribe to receive deep learning research briefs, FPO field data releases, and storage safety playbooks.
            </p>

            <AnimatePresence mode="wait">
              {!isSubscribed ? (
                <motion.form 
                  key="form"
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto pt-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="relative w-full">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-550" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your work email address..."
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-black/60 border border-neutral-900 rounded-full text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500/30 transition-all"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="bg-white text-black hover:bg-neutral-200 font-semibold rounded-full px-6 py-3 h-10 text-xs shrink-0 w-full sm:w-auto shadow-sm cursor-pointer"
                  >
                    Subscribe Briefs
                  </Button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  className="flex flex-col items-center justify-center gap-2 p-6 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl text-xs font-mono max-w-sm mx-auto"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 350, damping: 20 }}
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 mb-1">
                    <Check className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-sm text-white">Subscription Secured</span>
                  <span className="text-neutral-400 text-[10px] text-center">We have added your address to the distribution list. Standard research dispatches ship bi-weekly on Thursdays.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </section>

      {/* 6. ARTICLE DETAILS SLIDE-OVER DRAWER */}
      <AnimatePresence>
        {selectedArticle && (
          <>
            {/* Backdrop Blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="fixed inset-0 bg-black/80 z-50 backdrop-blur-xs"
            />

            {/* Slide-over Drawer Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 w-full md:w-[620px] bg-neutral-950 border-l border-neutral-900 z-50 flex flex-col h-full shadow-2xl"
            >
              {/* Reading Progress Bar */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-neutral-900 z-50">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-100 ease-out" 
                  style={{ width: `${scrollProgress}%` }}
                />
              </div>

              {/* Drawer Header (Sticky) */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-900 bg-neutral-950/80 backdrop-blur-md relative z-10 shrink-0">
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-neutral-500 font-bold uppercase tracking-wider">
                  <span>Resources</span>
                  <ChevronRight className="w-3 h-3 text-neutral-700" />
                  <span className="text-emerald-400">{selectedArticle.category}</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShareButton articleId={selectedArticle.id} />
                  <button 
                    ref={closeButtonRef}
                    onClick={() => setSelectedArticle(null)}
                    className="p-1.5 rounded-full border border-neutral-900 hover:border-neutral-805 bg-neutral-950 text-neutral-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 focus-visible:border-emerald-500"
                    aria-label="Close reader"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Drawer Content Area (Scrollable) */}
              <div 
                onScroll={handleDrawerScroll}
                className="flex-1 overflow-y-auto px-6 py-8 space-y-8 text-left [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-neutral-800 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent"
              >
                {/* Meta details */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-[10px] font-mono">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold">
                      {selectedArticle.type}
                    </span>
                    <div className="flex items-center gap-1 text-neutral-500">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{selectedArticle.readTime}</span>
                    </div>
                  </div>

                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white leading-tight">
                    {selectedArticle.title}
                  </h1>

                  {/* Author profile */}
                  <div className="flex items-center gap-3 pt-3 pb-6 border-b border-neutral-900/60">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${selectedArticle.author.gradient} flex items-center justify-center font-bold text-black text-xs shadow-md`}>
                      {selectedArticle.author.initials}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white flex items-center gap-1.5">
                        <User className="w-3 h-3 text-neutral-550" />
                        <span>{selectedArticle.author.name}</span>
                      </div>
                      <div className="text-[10px] font-mono text-neutral-500 flex items-center gap-3 mt-0.5">
                        <span>{selectedArticle.author.role}</span>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{selectedArticle.date}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Introduction */}
                <div className="text-neutral-250 text-sm md:text-base leading-relaxed font-normal bg-neutral-900/20 p-5 rounded-2xl border border-neutral-900/40 italic">
                  {selectedArticle.content.introduction}
                </div>

                {/* Article body sections */}
                <div className="space-y-8 pt-2">
                  {selectedArticle.content.sections.map((section, idx) => (
                    <div key={idx} className="space-y-4">
                      <h2 className="text-lg md:text-xl font-bold tracking-tight text-white flex items-center gap-2">
                        {section.title}
                      </h2>
                      <p className="text-neutral-350 text-xs sm:text-sm md:text-base leading-relaxed md:leading-loose">
                        {section.body}
                      </p>

                      {/* Render code block */}
                      {section.code && (
                        <div className="relative rounded-xl border border-neutral-900 bg-neutral-950 p-4 font-mono text-xs overflow-x-auto my-4 group/code">
                          <div className="absolute top-3 right-3 opacity-0 group-hover/code:opacity-100 transition-opacity">
                            <CopyButton text={section.code} />
                          </div>
                          <pre className="text-emerald-450 leading-relaxed text-left">
                            <code>{section.code}</code>
                          </pre>
                        </div>
                      )}

                      {/* Render data table */}
                      {section.table && (
                        <div className="my-6 overflow-x-auto rounded-xl border border-neutral-900 bg-neutral-950/40">
                          <table className="w-full text-left border-collapse text-[11px] font-mono">
                            <thead>
                              <tr className="border-b border-neutral-900 bg-neutral-900/40 text-neutral-400 font-bold uppercase">
                                {Object.keys(section.table[0]).map((key) => (
                                  <th key={key} className="px-4 py-2.5">{key}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {section.table.map((row, rIdx) => (
                                <tr key={rIdx} className="border-b border-neutral-900 last:border-0 hover:bg-neutral-900/20">
                                  {Object.values(row).map((val, cIdx) => (
                                    <td key={cIdx} className="px-4 py-2 text-neutral-300">{val}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Key takeaways */}
                <div className="p-6 rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.02] space-y-4">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    <span>Executive Takeaways</span>
                  </h3>
                  <ul className="space-y-2.5 text-xs text-neutral-300">
                    {selectedArticle.content.keyTakeaways.map((takeaway, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer CTA */}
                <div className="pt-6 border-t border-neutral-900/60 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-white">Ready to deploy?</h4>
                    <p className="text-[10px] text-neutral-500 leading-normal">Learn how AgriQ integrates with your specific trade flow.</p>
                  </div>
                  <Button
                    onClick={() => {
                      setSelectedArticle(null)
                      // Quick scroll to bottom or navigate to contact can be added
                    }}
                    className="bg-emerald-500 hover:bg-emerald-400 text-black font-semibold rounded-full px-5 py-2.5 text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <span>Connect with an Expert</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  )
}
