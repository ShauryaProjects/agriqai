import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import logoImg from "@/assets/images/logo.png"

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Resources", href: "/blog" },
  { label: "Contact", href: "/contact" },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const location = useLocation()

  // Toggle glassmorphism styling on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile navigation menu on route navigation
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMobileMenuOpen(false)
  }, [location])

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b",
        isScrolled
          ? "bg-black/60 backdrop-blur-xl border-neutral-900/80 py-3"
          : "bg-transparent border-transparent py-5"
      )}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* Unified Logo */}
        <Link to="/" className="flex items-center gap-2.5 group z-50">
          <img 
            src={logoImg} 
            alt="AgriQ.ai Logo" 
            className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]" 
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5">
          {NAV_LINKS.map((link, idx) => {
            const isActive = location.pathname === link.href
            return (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "relative px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors duration-300 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 rounded-full",
                  isActive ? "text-white" : "text-neutral-400 hover:text-neutral-200"
                )}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {hoveredIndex === idx && (
                  <motion.span
                    layoutId="navbar-hover"
                    className="absolute inset-0 bg-neutral-900/60 rounded-full -z-10 border border-neutral-800/30"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-4">
          <Button
            variant="ghost"
            asChild
            className="text-neutral-450 hover:text-white hover:bg-neutral-900/40 text-xs sm:text-sm rounded-full transition-all duration-300 h-11 px-4 focus-visible:ring-2 focus-visible:ring-emerald-500/40"
          >
            <Link to="/login">Sign In</Link>
          </Button>
          <Button
            asChild
            className="bg-white text-black hover:bg-neutral-200 font-semibold rounded-full px-5 h-11 text-xs sm:text-sm shadow-[0_0_15px_rgba(255,255,255,0.05)] transition-all duration-300 group focus-visible:ring-2 focus-visible:ring-emerald-500/40"
          >
            <Link to="/contact" className="flex items-center gap-1.5">
              Book Demo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-300" />
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Icon */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-neutral-450 hover:text-white w-11 h-11 flex items-center justify-center z-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 rounded-lg transition-colors duration-300"
          aria-label={isMobileMenuOpen ? "Close main menu" : "Open main menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Slide Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] as const }}
            className="fixed inset-0 bg-black z-40 flex flex-col justify-between pt-28 pb-12 px-6 md:hidden overflow-hidden"
          >
            {/* Mobile Nav items list */}
            <nav className="flex flex-col gap-6 mt-8">
              {NAV_LINKS.map((link, idx) => {
                const isActive = location.pathname === link.href
                return (
                  <motion.div
                    key={link.href}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.05, duration: 0.3 }}
                  >
                    <Link
                      to={link.href}
                      className={cn(
                        "text-3xl font-semibold tracking-tight block",
                        isActive
                          ? "text-emerald-400"
                          : "text-neutral-400 hover:text-neutral-100"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Mobile CTAs footer */}
            <motion.div
              className="flex flex-col gap-4 border-t border-neutral-900 pt-8"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <Button
                variant="outline"
                asChild
                className="w-full justify-center border-neutral-805 text-neutral-300 hover:text-white hover:bg-neutral-900/50 py-6 text-base rounded-xl"
              >
                <Link to="/login">Sign In</Link>
              </Button>
              <Button
                asChild
                className="w-full justify-center bg-white text-black hover:bg-neutral-200 py-6 text-base font-semibold rounded-xl"
              >
                <Link to="/contact" className="flex items-center justify-center gap-2">
                  Book Demo
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
