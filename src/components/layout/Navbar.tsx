'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useLang } from '@/lib/LanguageContext'
import clsx from 'clsx'

const navLinks = [
  { href: '/', zhLabel: '首页', enLabel: 'Home' },
  { href: '/about', zhLabel: '关于我们', enLabel: 'About' },
  { href: '/homestay', zhLabel: '寄宿家庭', enLabel: 'Homestay' },
  { href: '/activities', zhLabel: '活动旅行', enLabel: 'Activities' },
  { href: '/gallery', zhLabel: '精彩瞬间', enLabel: 'Gallery' },
  { href: '/faq', zhLabel: '常见问题', enLabel: 'FAQ' },
]

const programLinks = [
  { href: '/programs/short', zhLabel: '枫叶启航营（14天）', enLabel: 'Maple Explorer Camp (14 days)' },
  { href: '/programs/medium', zhLabel: '枫叶深浸营（4-6周）', enLabel: 'Maple Immersion Camp (4-6 weeks)' },
  { href: '/programs/long', zhLabel: '枫叶学者营（1学期）', enLabel: 'Maple Scholar Program' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [programsOpen, setProgramsOpen] = useState(false)
  const { lang, setLang, t } = useLang()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[#0D2818]/95 backdrop-blur-xl shadow-2xl'
          : 'bg-transparent backdrop-blur-sm'
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-[#C0392B] flex items-center justify-center text-xl shadow-lg group-hover:scale-110 transition-transform">
            🍁
          </div>
          <div>
            <div className="text-white font-black text-base leading-tight tracking-wide">West Coast</div>
            <div className="text-white/60 text-xs leading-tight tracking-widest uppercase">Consulting Inc.</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.slice(0, 1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                pathname === link.href
                  ? 'text-white bg-white/10'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              )}
            >
              {lang === 'zh' ? link.zhLabel : link.enLabel}
            </Link>
          ))}

          {/* Programs Dropdown */}
          <div className="relative" onMouseEnter={() => setProgramsOpen(true)} onMouseLeave={() => setProgramsOpen(false)}>
            <button className="px-4 py-2 rounded-lg text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all flex items-center gap-1">
              {t('游学项目', 'Programs')}
              <span className="text-xs">{programsOpen ? '▲' : '▼'}</span>
            </button>
            <AnimatePresence>
              {programsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 mt-1 w-64 bg-[#0D2818]/98 backdrop-blur-xl rounded-xl shadow-2xl border border-white/10 overflow-hidden"
                >
                  {programLinks.map((p) => (
                    <Link
                      key={p.href}
                      href={p.href}
                      className="block px-4 py-3 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors border-b border-white/5 last:border-0"
                    >
                      {lang === 'zh' ? p.zhLabel : p.enLabel}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                pathname === link.href
                  ? 'text-white bg-white/10'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              )}
            >
              {lang === 'zh' ? link.zhLabel : link.enLabel}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Language Toggle */}
          <div className="flex rounded-lg border border-white/20 overflow-hidden">
            <button
              onClick={() => setLang('zh')}
              className={clsx('px-3 py-1.5 text-xs font-medium transition-colors', lang === 'zh' ? 'bg-white text-[#1B4332]' : 'text-white/70 hover:text-white')}
            >
              中文
            </button>
            <button
              onClick={() => setLang('en')}
              className={clsx('px-3 py-1.5 text-xs font-medium transition-colors', lang === 'en' ? 'bg-white text-[#1B4332]' : 'text-white/70 hover:text-white')}
            >
              EN
            </button>
          </div>
          <Link
            href="/contact"
            className="px-5 py-2 bg-[#C0392B] hover:bg-[#E74C3C] text-white text-sm font-bold rounded-lg transition-all hover:shadow-lg hover:scale-105 active:scale-95"
          >
            {t('立即咨询', 'Enquire Now')}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <div className={clsx('w-6 h-0.5 bg-current transition-all mb-1.5', mobileOpen && 'rotate-45 translate-y-2')} />
          <div className={clsx('w-6 h-0.5 bg-current transition-all mb-1.5', mobileOpen && 'opacity-0')} />
          <div className={clsx('w-6 h-0.5 bg-current transition-all', mobileOpen && '-rotate-45 -translate-y-2')} />
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#0D2818]/98 backdrop-blur-xl border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                >
                  {lang === 'zh' ? link.zhLabel : link.enLabel}
                </Link>
              ))}
              <div className="pt-2 pb-1 px-4 text-xs text-white/40 uppercase tracking-widest">{t('游学项目', 'Programs')}</div>
              {programLinks.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors text-sm pl-8"
                >
                  {lang === 'zh' ? p.zhLabel : p.enLabel}
                </Link>
              ))}
              <div className="flex gap-2 mt-4">
                <button onClick={() => setLang('zh')} className={clsx('flex-1 py-2 rounded-lg text-sm font-medium transition-colors', lang === 'zh' ? 'bg-white text-[#1B4332]' : 'border border-white/20 text-white/70')}>中文</button>
                <button onClick={() => setLang('en')} className={clsx('flex-1 py-2 rounded-lg text-sm font-medium transition-colors', lang === 'en' ? 'bg-white text-[#1B4332]' : 'border border-white/20 text-white/70')}>English</button>
              </div>
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="block mt-2 py-3 bg-[#C0392B] text-white text-center rounded-lg font-bold">
                {t('立即咨询', 'Enquire Now')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
