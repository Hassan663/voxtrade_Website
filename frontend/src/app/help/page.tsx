'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HelpCircle,
  Mail,
  Search,
  ChevronDown,
  ArrowRight,
  Shield,
  CreditCard,
  Smartphone,
  Bell,
  Bot,
  TrendingUp,
} from 'lucide-react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function HelpPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [query, setQuery] = useState('')

  const categories = [
    { icon: Smartphone, title: 'Getting Started', desc: 'Install, sign up, and set up your first watchlist.' },
    { icon: TrendingUp, title: 'Trading Features', desc: 'Insider trades, politician trades, and Trump Tracker.' },
    { icon: Bot, title: 'VoxAI', desc: 'Using the AI assistant effectively.' },
    { icon: Bell, title: 'Alerts & Notifications', desc: 'Custom alerts and push notifications.' },
    { icon: CreditCard, title: 'Billing & Plans', desc: 'Subscriptions, refunds, and upgrades.' },
    { icon: Shield, title: 'Account & Security', desc: 'Login, 2FA, and account recovery.' },
  ]

  const faqs = [
    {
      q: 'Is VoxTrade really free?',
      a: 'Yes, there is a free plan. It includes Stock News, Trending Tickers, Trump Tracker, Basic Market Data, and a Personal Watchlist. Standard ($19.99/month) adds Insider Trades, Politician Trades, Earnings & IPO Calendar, and Push Notifications. Pro ($39.99/month) adds BioPharma Catalysts, Volatility Scanner, and VoxAI Insights.',
    },
    {
      q: 'How fast are insider trade alerts?',
      a: 'Insider trade data comes from SEC Form 4 filings and is updated in near real-time, as soon as filings are available. Insider Trades and Push Notifications are included in the Standard and Pro plans.',
    },
    {
      q: 'Where does politician trade data come from?',
      a: 'Directly from official House and Senate Periodic Transaction Reports filed under the STOCK Act of 2012. We do not aggregate from third parties - we parse the original filings.',
    },
    {
      q: 'Can I customize alerts for specific stocks?',
      a: 'Yes. You can create alerts for specific tickers, insider roles (CEO, CFO, etc.), transaction sizes, or specific politicians. Push Notifications are included in the Standard and Pro plans.',
    },
    {
      q: 'Is my financial data secure?',
      a: 'VoxTrade does not connect to your brokerage accounts and never sees your trades. We take data protection seriously. See our Privacy Policy for details on what we collect and how it is protected.',
    },
    {
      q: 'How do I cancel my subscription?',
      a: 'Open the app, go to Settings → Subscription, and tap "Manage Subscription." Cancellations take effect at the end of your current billing period and you keep access until then.',
    },
    {
      q: 'Does VoxAI give financial advice?',
      a: 'No. VoxAI provides data, analysis, and context - but it does not give personalized financial advice. Always do your own research and consult a licensed financial advisor before making investment decisions.',
    },
    {
      q: 'Which devices are supported?',
      a: 'VoxTrade is available on iPhone, iPad, and Android devices.',
    },
  ]

  const filtered = query
    ? faqs.filter(
        (f) =>
          f.q.toLowerCase().includes(query.toLowerCase()) ||
          f.a.toLowerCase().includes(query.toLowerCase()),
      )
    : faqs

  return (
    <main className="min-h-screen bg-black">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Help Center</span>
            <h1 className="text-5xl md:text-6xl font-bold mt-4 mb-6">
              How can we
              <br />
              <span className="gradient-text">help you?</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8">
              Search our FAQs or browse categories below.
            </p>

            {/* Search */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search FAQs..."
                className="w-full pl-12 pr-4 py-4 bg-dark-100 border border-dark-400 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-padding bg-dark-100">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Browse by Category</h2>
            <p className="text-xl text-gray-400">Find answers organized by topic.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -5 }}
                className="card cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-4">
                  <c.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">{c.title}</h3>
                <p className="text-gray-400 text-sm">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-400">Quick answers to common questions.</p>
          </motion.div>

          <div className="space-y-3">
            {filtered.length === 0 && (
              <div className="card text-center text-gray-400">
                No results for &ldquo;{query}&rdquo;. Try a different search or contact us below.
              </div>
            )}
            {filtered.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="card"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <span className="font-semibold pr-4">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${openIndex === i ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-gray-400 mt-4 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="section-padding bg-dark-100">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Still need help?</h2>
            <p className="text-xl text-gray-400">Support is available by email.</p>
          </motion.div>

          <div className="grid gap-6 max-w-md mx-auto">
            <motion.a
              href="mailto:brendan@voxtradeapp.com"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="card text-center cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-4">
                <Mail className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Email Support</h3>
              <p className="text-gray-400 text-sm mb-3">We aim to respond within 1 business day.</p>
              <span className="text-primary text-sm">brendan@voxtradeapp.com</span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <HelpCircle className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-6">Can&apos;t find what you need?</h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Email our support team at brendan@voxtradeapp.com. We aim to respond within 1 business day.
            </p>
            <Link href="mailto:brendan@voxtradeapp.com" className="btn-primary inline-flex items-center gap-2">
              Contact Support <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
