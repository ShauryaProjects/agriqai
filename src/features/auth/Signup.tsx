import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Mail, Lock, ArrowRight, ArrowLeft, User, Briefcase, Eye, EyeOff, Check, X, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import logoImg from "@/assets/images/logo.png"
import SEO from "@/components/seo/SEO"

export default function Signup() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ name: "", organization: "", email: "", password: "" })
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState("")

  // Password rules validation state
  const [validation, setValidation] = useState({
    length: false,
    number: false,
    special: false
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  // Validate password rules dynamically
  useEffect(() => {
    const password = formData.password
    setValidation({
      length: password.length >= 8,
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    })
  }, [formData.password])

  const isFormValid = formData.name && formData.organization && formData.email && Object.values(validation).every(Boolean)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isFormValid || isSubmitting) return

    setIsSubmitting(true)
    setSubmitStatus("generating_keypair")
    
    // Simulate premium cryptography setup
    await new Promise(resolve => setTimeout(resolve, 800))
    setSubmitStatus("registering_organization")
    
    await new Promise(resolve => setTimeout(resolve, 1000))
    setSubmitStatus("finalizing_ledger_record")
    
    await new Promise(resolve => setTimeout(resolve, 600))
    setSubmitStatus("success")
    
    await new Promise(resolve => setTimeout(resolve, 500))
    setIsSubmitting(false)
    navigate("/login")
  }

  return (
    <div className="relative min-h-screen bg-black text-neutral-100 font-sans flex flex-col justify-center items-center overflow-hidden py-12 px-6">
      <SEO 
        title="Register Organization Node — AgriQ.ai Sourcing Ledger" 
        description="Register a new digital raw crop procurement node workspace on the secure AgriQ.ai decentralized supply chain ledger." 
        canonicalUrl="/signup"
      />

      {/* Spotlights and Grid Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-45">
        <div className="absolute top-[20%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-[1000px] h-[600px] rounded-full bg-emerald-500/10 blur-[130px]" />
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Top Navigation Row */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-20">
        <Link to="/" className="flex items-center gap-2 group text-xs font-mono font-bold uppercase tracking-wider text-neutral-450 hover:text-white transition-colors duration-300">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-300" />
          Back to Home
        </Link>
        <Link to="/" className="flex items-center group">
          <img src={logoImg} alt="AgriQ.ai Logo" className="h-7 w-auto object-contain" />
        </Link>
      </div>

      {/* Signup Card */}
      <motion.div 
        className="relative z-10 w-full max-w-md bg-neutral-950/45 border border-neutral-900 rounded-2xl shadow-[0_0_80px_rgba(0,0,0,0.4)] overflow-hidden my-6"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Glow accent line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500/0 via-emerald-500/30 to-emerald-500/0" />

        <div className="p-8 sm:p-10 flex flex-col">
          {/* Header text */}
          <div className="text-center space-y-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-emerald-500/10 bg-emerald-500/5 text-[9px] font-bold tracking-widest text-emerald-400 uppercase font-mono">
              Register Node <Sparkles className="w-2.5 h-2.5" />
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-white mt-1">Create Account</h1>
            <p className="text-xs text-neutral-450">Deploy a secure workspace node for your organization</p>
          </div>

          <AnimatePresence mode="wait">
            {!isSubmitting ? (
              <motion.form 
                key="signup-form"
                onSubmit={handleSubmit} 
                className="space-y-4 text-left"
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {/* Full name input */}
                <div className="space-y-1">
                  <label htmlFor="name" className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-450">Full Name</label>
                  <div className="relative group">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-550 group-focus-within:text-emerald-500 transition-colors" />
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2 bg-black/60 border border-neutral-900 rounded-xl text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Organization name input */}
                <div className="space-y-1">
                  <label htmlFor="organization" className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-450">Organization</label>
                  <div className="relative group">
                    <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-550 group-focus-within:text-emerald-500 transition-colors" />
                    <input
                      id="organization"
                      type="text"
                      name="organization"
                      required
                      placeholder="Parsara FPO or Sourcing Corp"
                      value={formData.organization}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2 bg-black/60 border border-neutral-900 rounded-xl text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Email input */}
                <div className="space-y-1">
                  <label htmlFor="email" className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-450">Workspace Email</label>
                  <div className="relative group">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-550 group-focus-within:text-emerald-500 transition-colors" />
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2 bg-black/60 border border-neutral-900 rounded-xl text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Password input */}
                <div className="space-y-1">
                  <label htmlFor="password" className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-450">Password</label>
                  <div className="relative group">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-550 group-focus-within:text-emerald-500 transition-colors" />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      required
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full pl-10 pr-10 py-2 bg-black/60 border border-neutral-900 rounded-xl text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all duration-300"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-550 hover:text-neutral-350 focus:outline-none"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Password requirements checklist */}
                <div className="bg-black/40 border border-neutral-900 rounded-xl p-3 space-y-2 text-left">
                  <div className="text-[8px] font-mono font-bold text-neutral-500 uppercase tracking-wide">Security Policies</div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {[
                      { key: "length", text: "At least 8 characters" },
                      { key: "number", text: "Contains a number" },
                      { key: "special", text: "Contains a symbol" }
                    ].map((rule) => {
                      const isValid = validation[rule.key as keyof typeof validation]
                      return (
                        <div key={rule.key} className="flex items-center gap-2 text-[10px] font-mono">
                          <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all duration-300 ${
                            isValid 
                              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
                              : "bg-neutral-900 border-neutral-850 text-neutral-600"
                          }`}>
                            {isValid ? <Check className="w-2 h-2 stroke-[3]" /> : <X className="w-2 h-2 stroke-[3]" />}
                          </span>
                          <span className={isValid ? "text-neutral-300" : "text-neutral-500"}>{rule.text}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Submit button */}
                <Button
                  type="submit"
                  disabled={!isFormValid}
                  className={`w-full font-bold rounded-xl py-6 mt-2 text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(255,255,255,0.02)] ${
                    isFormValid 
                      ? "bg-white text-black hover:bg-neutral-200 cursor-pointer" 
                      : "bg-neutral-900 border border-neutral-850 text-neutral-600 cursor-not-allowed"
                  }`}
                >
                  Deploy Node
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </motion.form>
            ) : (
              <motion.div 
                key="submitting-spinner"
                className="flex flex-col items-center justify-center py-12 space-y-6 text-center min-h-[300px]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {/* Secure laser scanner sweep animation */}
                <div className="relative w-20 h-20 bg-neutral-900 border border-neutral-800 rounded-2xl flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:10px_10px]" />
                  
                  {submitStatus !== "success" ? (
                    <>
                      <div className="w-10 h-10 border-2 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
                      <motion.div 
                        className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-450 to-transparent shadow-[0_0_10px_#34d399]"
                        initial={{ top: "10%" }}
                        animate={{ top: "90%" }}
                        transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
                      />
                    </>
                  ) : (
                    <motion.div 
                      className="w-10 h-10 bg-emerald-500/10 rounded-full border border-emerald-500/30 flex items-center justify-center text-emerald-400"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <Check className="w-5 h-5 stroke-[3]" />
                    </motion.div>
                  )}
                </div>

                {/* Submitting text and metadata */}
                <div className="space-y-2">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest font-bold animate-pulse">
                    {submitStatus === "generating_keypair" && "GENERATING WORKSPACE KEYPAIR..."}
                    {submitStatus === "registering_organization" && "REGISTERING ORGANIZATION ENTRY..."}
                    {submitStatus === "finalizing_ledger_record" && "FINALIZING CRYPTOGRAPHIC LEDGER RECORD..."}
                    {submitStatus === "success" && "NODE SUCCESSFULLY REGISTERED!"}
                  </span>
                  <p className="text-xs text-neutral-450 max-w-xs font-mono">
                    {submitStatus === "generating_keypair" && "Creating decentralized private key pair..."}
                    {submitStatus === "registering_organization" && "Syncing FPO/sourcing node metadata with mainnet..."}
                    {submitStatus === "finalizing_ledger_record" && "Generating digital identity credentials..."}
                    {submitStatus === "success" && "Loading secure workspace authentication node..."}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer info link */}
        <div className="bg-neutral-950/60 border-t border-neutral-900/60 px-8 py-5 text-center text-xs text-neutral-500">
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-emerald-400 hover:text-emerald-300 transition-colors uppercase tracking-wider text-[10px] font-mono ml-1">Sign In</Link>
        </div>
      </motion.div>
    </div>
  )
}
