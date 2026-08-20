import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { BRAND, NAV_LINKS } from '../data/site.js'

export default function DarkNavbar() {
  const location = useLocation()

  return (
    <nav className="flex items-center justify-between py-6 px-6 md:px-10 w-full">
      <Link to="/" className="font-display text-2xl tracking-tight text-[#3B2E22]">
        {BRAND.name}
      </Link>
      <ul className="hidden md:flex items-center gap-10 text-[#3B2E22]/70 text-sm tracking-wide">
        {NAV_LINKS.map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              className={`cursor-pointer transition-colors hover:text-[#3B2E22] ${
                location.pathname === link.path ? 'text-[#3B2E22]' : ''
              }`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="flex items-center rounded-full pl-5 pr-2 py-1.5 gap-3 text-sm font-medium bg-[#3B2E22] text-cream"
      >
        <span>Enquire</span>
        <div className="p-1.5 rounded-full flex items-center justify-center bg-cream/10">
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
      </motion.button>
    </nav>
  )
}
