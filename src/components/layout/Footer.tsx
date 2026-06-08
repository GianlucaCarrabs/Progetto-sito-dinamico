import { useState } from 'react'
import { motion } from 'framer-motion'
import { Volume2, ArrowRight, Music, MessageCircle, Play, Briefcase } from 'lucide-react'

const LINKS = {
  Products: ['Headphones', 'Earbuds', 'Hi-Fi Speakers', 'Accessories', 'Limited Editions'],
  Company: ['Our Story', 'Sound Lab', 'Sustainability', 'Careers', 'Press'],
  Support: ['Find a Store', 'Track Your Order', 'Warranty', 'Returns', 'Contact Us'],
}

const SOCIALS = [
  { icon: Music, label: 'Instagram', href: '#' },
  { icon: MessageCircle, label: 'Twitter', href: '#' },
  { icon: Play, label: 'YouTube', href: '#' },
  { icon: Briefcase, label: 'LinkedIn', href: '#' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) { setSubscribed(true); setEmail('') }
  }

  return (
    <footer className="bg-[#080808] border-t border-[rgba(255,255,255,0.06)] pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Volume2 className="w-5 h-5 text-[#c8a96e]" />
              <span className="font-display text-2xl font-bold tracking-[0.15em]">SONARA</span>
            </div>
            <p className="text-sm text-[#8a8580] leading-relaxed max-w-xs mb-8">
              Scandinavian audio engineering. Crafted for the ones who listen closely.
            </p>
            <p className="text-xs tracking-[0.3em] uppercase text-[#f0ece4] mb-3">Stay in tune</p>
            {subscribed ? (
              <motion.p
                className="text-sm text-[#c8a96e]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >Thank you for subscribing.</motion.p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 bg-[#111] border border-[rgba(255,255,255,0.08)] px-4 py-3 text-sm text-[#f0ece4] placeholder:text-[#8a8580] outline-none focus:border-[#c8a96e] transition-colors"
                  required
                />
                <motion.button
                  type="submit"
                  className="px-4 py-3 bg-[#c8a96e] text-[#0a0a0a] hover:bg-[#e8c98e] transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Subscribe"
                >
                  <ArrowRight size={18} />
                </motion.button>
              </form>
            )}
          </div>

          {Object.entries(LINKS).map(([category, links]) => (
            <div key={category}>
              <p className="text-xs tracking-[0.3em] uppercase text-[#f0ece4] mb-5">{category}</p>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-sm text-[#8a8580] hover:text-[#c8a96e] transition-colors duration-200">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-[rgba(255,255,255,0.04)]">
          <p className="text-xs text-[#8a8580]">© 2025 SONARA Audio AB. All rights reserved. Stockholm, Sweden.</p>
          <div className="flex items-center gap-4">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                className="w-8 h-8 flex items-center justify-center text-[#8a8580] hover:text-[#c8a96e] transition-colors duration-200"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map(t => (
              <a key={t} href="#" className="text-xs text-[#8a8580] hover:text-[#c8a96e] transition-colors duration-200">{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
