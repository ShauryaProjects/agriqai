import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Linkedin, Youtube } from "lucide-react"
import logoImg from "@/assets/images/logo.png"

// Custom SVG path for X (formerly Twitter)
const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const FOOTER_SECTIONS = [
  {
    title: "Products",
    links: [
      { label: "AgriQ Procure", href: "/products" },
      { label: "IPhy", href: "/products/iphy" },
      { label: "AflaPredict", href: "/products/aflapredict" },
      { label: "Quality Analytics", href: "/" },
    ]
  },
  {
    title: "Solutions",
    links: [
      { label: "Procurement", href: "/solutions" },
      { label: "Quality Management", href: "/solutions" },
      { label: "Traceability", href: "/solutions" },
      { label: "Risk Prediction", href: "/solutions" },
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Resources", href: "/blog" },
      { label: "Careers", href: "/about" },
      { label: "Contact", href: "/contact" },
    ]
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "/blog" },
      { label: "Case Studies", href: "/blog" },
      { label: "FAQs", href: "/contact" },
      { label: "Support", href: "/contact" },
    ]
  }
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <motion.footer 
      className="relative z-10 w-full border-t border-neutral-900 bg-black pt-24 pb-12 overflow-hidden"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Decorative background ambient lighting */}
      <div className="absolute bottom-0 left-[10%] w-[350px] h-[350px] rounded-full bg-emerald-500/[0.008] blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6">
        
        {/* Main Grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-12 mb-16">
          
          {/* Logo & Info column (Col Span 4) */}
          <div className="col-span-2 md:col-span-4 flex flex-col items-start gap-5 text-left">
            <Link to="/" className="flex items-center gap-2.5 group">
              <img 
                src={logoImg} 
                alt="AgriQ.ai Logo" 
                className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]" 
              />
            </Link>
            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              AI-powered quality intelligence, procurement, and risk prediction for agricultural supply chains.
            </p>
            <p className="text-[10px] text-neutral-500 font-mono mt-1">
              Built by Froots Technologies Pvt. Ltd.
            </p>
            
            {/* Social Icons list */}
            <div className="flex items-center gap-3 mt-2">
              {[
                { icon: <Linkedin className="w-4.5 h-4.5" />, href: "#", aria: "LinkedIn" },
                { icon: <XIcon />, href: "#", aria: "X/Twitter" },
                { icon: <Youtube className="w-5 h-5" />, href: "#", aria: "YouTube" }
              ].map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  aria-label={social.aria}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-lg bg-neutral-950 border border-neutral-900 text-neutral-400 hover:text-white hover:border-neutral-800 flex items-center justify-center transition-all duration-300 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links columns (Col Span 2 each) */}
          {FOOTER_SECTIONS.map((section, idx) => (
            <div key={idx} className="col-span-1 sm:col-span-1 md:col-span-2 flex flex-col items-start gap-4 text-left">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-450 select-none">
                {section.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {section.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <motion.div
                      whileHover={{ x: 2 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <Link 
                        to={link.href}
                        className="text-neutral-400 hover:text-neutral-200 text-xs sm:text-sm transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded px-1 -mx-1"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Bottom copyright & terms bar */}
        <div className="border-t border-neutral-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div>
            © {currentYear} AgriQ (Froots Technologies Pvt. Ltd.). All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link to="/contact" className="hover:text-neutral-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded px-1 -mx-1">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-neutral-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded px-1 -mx-1">Terms of Service</Link>
          </div>
        </div>

      </div>
    </motion.footer>
  )
}
