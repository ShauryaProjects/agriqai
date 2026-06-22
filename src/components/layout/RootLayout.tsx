import { Suspense } from "react"
import { Outlet, useLocation, ScrollRestoration } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import Navbar from "./Navbar"
import Footer from "./Footer"

export default function RootLayout() {
  const location = useLocation()

  return (
    <div className="relative min-h-screen bg-black text-neutral-100 font-sans">
      <ScrollRestoration />
      {/* Premium background radial gradient and dot grid */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-40">
        {/* Radial gradient glow */}
        <div className="absolute top-[-10%] left-[50%] -translate-x-[50%] w-[1000px] h-[600px] rounded-full bg-emerald-500/10 blur-[120px]" />
        
        {/* Dot pattern overlay */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Global Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="relative z-10 min-h-screen">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <Suspense fallback={
              <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
                <div className="relative w-10 h-10 flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500/20 opacity-75"></span>
                  <div className="w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                </div>
                <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold animate-pulse">Loading Platform...</span>
              </div>
            }>
              <Outlet />
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Premium SaaS Footer */}
      <Footer />
    </div>
  )
}
