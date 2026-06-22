import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Mail, Lock, ArrowRight, ArrowLeft, Eye, EyeOff, Sparkles, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import logoImg from "@/assets/images/logo.png"
import SEO from "@/components/seo/SEO"

export default function Login() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ email: "", password: "" })
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return

    setIsSubmitting(true)
    setSubmitStatus("establishing_connection")
    
    // Simulate multi-step secure ledger login auth scanning
    await new Promise(resolve => setTimeout(resolve, 800))
    setSubmitStatus("checking_spectral_hash")
    
    await new Promise(resolve => setTimeout(resolve, 1000))
    setSubmitStatus("authenticating")
    
    await new Promise(resolve => setTimeout(resolve, 600))
    setSubmitStatus("success")
    
    await new Promise(resolve => setTimeout(resolve, 500))
    setIsSubmitting(false)
    navigate("/")
  }

  return (
    <div className="relative min-h-screen bg-black text-neutral-100 font-sans flex flex-col justify-center items-center overflow-hidden py-12 px-6">
      <SEO 
        title="Sign In — AgriQ.ai Sourcing Ledger" 
        description="Access AgriQ quality diagnostics, automated contracts procurement ledger, and aflatoxin mold risk warning index dashboard." 
        canonicalUrl="/login"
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

      {/* Login Card */}
      <motion.div 
        className="relative z-10 w-full max-w-md bg-neutral-950/45 border border-neutral-900 rounded-2xl shadow-[0_0_80px_rgba(0,0,0,0.4)] overflow-hidden"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Glow accent line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500/0 via-emerald-500/30 to-emerald-500/0" />

        <div className="p-8 sm:p-10 flex flex-col">
          {/* Header text */}
          <div className="text-center space-y-2 mb-8">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-emerald-500/10 bg-emerald-500/5 text-[9px] font-bold tracking-widest text-emerald-400 uppercase font-mono">
              Secure Auth Node <Sparkles className="w-2.5 h-2.5" />
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-white mt-1">Sign In</h1>
            <p className="text-xs text-neutral-450">Access your digital procurement workspace</p>
          </div>

          <AnimatePresence mode="wait">
            {!isSubmitting ? (
              <motion.form 
                key="login-form"
                onSubmit={handleSubmit} 
                className="space-y-5 text-left"
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {/* Email input group */}
                <div className="space-y-1.5">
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
                      className="w-full pl-10 pr-4 py-2.5 bg-black/60 border border-neutral-900 rounded-xl text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Password input group */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label htmlFor="password" className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-450">Password</label>
                    <Link to="/contact" className="text-[9px] font-mono font-bold uppercase tracking-wider text-emerald-450 hover:text-emerald-300 transition-colors">Forgot?</Link>
                  </div>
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
                      className="w-full pl-10 pr-10 py-2.5 bg-black/60 border border-neutral-900 rounded-xl text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all duration-300"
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

                {/* Submit button */}
                <Button
                  type="submit"
                  className="w-full bg-white text-black hover:bg-neutral-200 font-bold rounded-xl py-6 mt-2 text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(255,255,255,0.02)]"
                >
                  Authorize Node
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>

                {/* Horizontal divider */}
                <div className="relative my-6 flex items-center justify-center">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-neutral-900" />
                  </div>
                  <span className="relative bg-neutral-950 px-3 text-[9px] font-mono uppercase tracking-wider text-neutral-600">or connect via</span>
                </div>

                {/* Social Login buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    className="border-neutral-900 hover:border-neutral-800 bg-neutral-950/40 text-neutral-300 hover:text-white rounded-xl py-5 text-xs font-semibold flex items-center justify-center gap-2"
                    onClick={() => navigate("/")}
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                      <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.478 0-6.3-2.823-6.3-6.3 0-3.478 2.822-6.3 6.3-6.3 1.63 0 3.106.623 4.225 1.637l3.136-3.136C19.263 2.553 16.033 1.2 12.24 1.2c-5.96 0-10.8 4.84-10.8 10.8s4.84 10.8 10.8 10.8c5.448 0 9.878-3.9 9.878-10.8 0-.585-.052-1.15-.148-1.715H12.24z"/>
                    </svg>
                    Google
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="border-neutral-900 hover:border-neutral-800 bg-neutral-950/40 text-neutral-300 hover:text-white rounded-xl py-5 text-xs font-semibold flex items-center justify-center gap-2"
                    onClick={() => navigate("/")}
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                    </svg>
                    GitHub
                  </Button>
                </div>
              </motion.form>
            ) : (
              <motion.div 
                key="submitting-spinner"
                className="flex flex-col items-center justify-center py-12 space-y-6 text-center min-h-[280px]"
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
                      className="w-10 h-10 bg-emerald-500/10 rounded-full border border-emerald-500/30 flex items-center justify-center text-emerald-450"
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
                    {submitStatus === "establishing_connection" && "ESTABLISHING SECURE TUNNEL..."}
                    {submitStatus === "checking_spectral_hash" && "VERIFYING CRYPTOGRAPHIC KEY..."}
                    {submitStatus === "authenticating" && "AUTHORIZING LEDGER ACCESS..."}
                    {submitStatus === "success" && "NODE ENCRYPTED & GRANTED!"}
                  </span>
                  <p className="text-xs text-neutral-450 max-w-xs font-mono">
                    {submitStatus === "establishing_connection" && "Connecting to Froots ledger API node..."}
                    {submitStatus === "checking_spectral_hash" && "Checking database records hash index..."}
                    {submitStatus === "authenticating" && "Generating cryptographic JWT session key..."}
                    {submitStatus === "success" && "Loading secure workspace dashboard view..."}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer info link */}
        <div className="bg-neutral-950/60 border-t border-neutral-900/60 px-8 py-5 text-center text-xs text-neutral-500">
          New to AgriQ.ai?{" "}
          <Link to="/signup" className="font-bold text-emerald-400 hover:text-emerald-300 transition-colors uppercase tracking-wider text-[10px] font-mono ml-1">Create Account</Link>
        </div>
      </motion.div>
    </div>
  )
}
