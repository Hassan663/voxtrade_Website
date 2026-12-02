'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, TrendingUp, Users, Megaphone, Bot, Bell, Zap, Flame, Newspaper, CalendarDays, Activity } from 'lucide-react'
import Link from 'next/link'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isProductsOpen, setIsProductsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const productGroups = [
    {
      title: 'Insider Intelligence',
      items: [
        { name: 'Insider Trades', href: '/insider-trades', icon: TrendingUp, desc: 'Real-time insider trades' },
        { name: 'Politician Trades', href: '/politician-trades', icon: Users, desc: 'Congress member trades with party & committee info' },
        { name: 'Trump Tracker', href: '/trump-tracker', icon: Megaphone, desc: 'AI sentiment analysis on Truth Social posts' },
      ],
    },
    {
      title: 'AI-Powered Features',
      items: [
        { name: 'VoxAI Assistant', href: '/vox-ai', icon: Bot, desc: 'Personal AI analyst for market questions' },
        { name: 'Smart Alerts', href: '/features', icon: Bell, desc: 'Custom notifications for trades, news & earnings' },
        { name: 'Real-Time Signals', href: '/features', icon: Zap, desc: 'Momentum from order flow, sentiment & options' },
      ],
    },
    {
      title: 'Market Data',
      items: [
        { name: 'Trending Stocks', href: '/features', icon: Flame, desc: 'Trending on Reddit, Twitter & StockTwits' },
        { name: 'Market News', href: '/features', icon: Newspaper, desc: 'Aggregated from trusted financial news sources' },
        { name: 'Earnings & IPO Calendar', href: '/features', icon: CalendarDays, desc: 'With macro events' },
        { name: 'Volatility Scanner', href: '/features', icon: Activity, desc: 'Scan for unusual market activity' },
      ],
    },
  ]

  const navLinks = [
    { name: 'Features', href: '/features' },
    { name: 'Download', href: '/download' },
    { name: 'Help', href: '/help' },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 px-4 md:px-8 transition-all duration-300 ${
          isScrolled ? 'glass py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container-custom relative flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center">
              <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <filter id="navLogoGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="2.2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <g filter="url(#navLogoGlow)">
                  <rect x="17.2" y="30" width="1.6" height="44" rx="0.8" fill="#00C896" />
                  <rect x="33.2" y="18" width="1.6" height="64" rx="0.8" fill="#1CE7C9" />
                  <rect x="49.2" y="10" width="1.6" height="80" rx="0.8" fill="#3DF0DA" />
                  <rect x="65.2" y="18" width="1.6" height="64" rx="0.8" fill="#1CE7C9" />
                  <rect x="81.2" y="30" width="1.6" height="44" rx="0.8" fill="#00C896" />
                  <rect x="12" y="40" width="12" height="24" rx="3" fill="#00C896" />
                  <rect x="28" y="28" width="12" height="44" rx="3" fill="#1CE7C9" />
                  <rect x="44" y="20" width="12" height="56" rx="3" fill="#3DF0DA" />
                  <rect x="60" y="28" width="12" height="44" rx="3" fill="#1CE7C9" />
                  <rect x="76" y="40" width="12" height="24" rx="3" fill="#00C896" />
                </g>
              </svg>
            </div>
            <span className="text-2xl font-bold tracking-tight">
              Vox<span className="text-primary">Trade</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 self-stretch">
            {/* Products Mega-menu (panel is positioned against the nav container so it stays centered on-screen) */}
            <div
              className="flex items-center self-stretch"
              onMouseEnter={() => setIsProductsOpen(true)}
              onMouseLeave={() => setIsProductsOpen(false)}
            >
              <button className="flex items-center gap-1 text-gray-300 hover:text-primary transition-colors font-medium text-sm">
                Products
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transition-transform ${isProductsOpen ? 'rotate-180' : ''}`}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <AnimatePresence>
                {isProductsOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[min(60rem,calc(100vw-2rem))]">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                    >
                      <div
                        className="glass-strong rounded-2xl p-4 lg:p-5 shadow-2xl max-h-[calc(100vh-8rem)] overflow-y-auto"
                        style={{ boxShadow: '0 20px 60px -10px rgba(0, 255, 200, 0.2), 0 0 40px rgba(139, 92, 246, 0.1)' }}
                      >
                        <div className="grid grid-cols-3 gap-2 lg:gap-4">
                          {productGroups.map((group) => (
                            <div key={group.title} className="min-w-0">
                              <div className="px-3 pb-2 mb-1 text-[11px] uppercase tracking-wider font-semibold text-primary/80 border-b border-white/5">
                                {group.title}
                              </div>
                              {group.items.map((p) => (
                                <Link
                                  key={p.name}
                                  href={p.href}
                                  onClick={() => setIsProductsOpen(false)}
                                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-all group"
                                >
                                  <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                    <p.icon className="w-5 h-5 text-primary" />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="font-semibold text-sm group-hover:text-primary transition-colors">{p.name}</div>
                                    <div className="text-xs text-gray-400 leading-snug">{p.desc}</div>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="link-underline text-gray-300 hover:text-white transition-colors duration-300 font-medium text-sm"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/download"
              className="btn-primary text-sm"
            >
              Download App
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black/95 pt-24 pb-10 px-6 md:hidden overflow-y-auto overscroll-contain"
          >
            <div className="flex flex-col gap-2">
              <div className="text-xs uppercase tracking-wider text-gray-500 font-semibold mt-2 mb-1">Products</div>
              {productGroups.map((group) => (
                <div key={group.title} className="mb-2">
                  <div className="text-[11px] uppercase tracking-wider text-primary/80 font-semibold px-3 pt-2 pb-1">{group.title}</div>
                  {group.items.map((p) => (
                    <Link
                      key={p.name}
                      href={p.href}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-dark-300 transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                        <p.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold">{p.name}</div>
                        <div className="text-xs text-gray-400">{p.desc}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              ))}

              <div className="text-xs uppercase tracking-wider text-gray-500 font-semibold mt-6 mb-1">Company</div>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-xl font-semibold text-white hover:text-primary transition-colors p-3"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              <Link
                href="/download"
                className="btn-primary text-center mt-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Download App
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
