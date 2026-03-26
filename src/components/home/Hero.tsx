'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useLang } from '@/lib/LanguageContext'
import { IMAGES } from '@/lib/images'

export default function Hero() {
  const { t } = useLang()

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <Image
        src={IMAGES.hero}
        alt="Vancouver skyline"
        fill
        className="object-cover object-center"
        priority
        quality={90}
      />

      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      {/* Green tint overlay */}
      <div className="absolute inset-0 bg-[#0D2818]/40" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Main content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-[#C0392B]/20 border border-[#C0392B]/40 backdrop-blur-sm rounded-full px-4 py-2 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#C0392B] animate-pulse" />
              <span className="text-white/90 text-sm font-medium">
                {t('🍁 温哥华 · 加拿大游学专家', '🍁 Vancouver · Study Tour Experts')}
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-white font-black leading-none mb-6"
              style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}
            >
              {t('让孩子走进', 'Real Canadian')}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C0392B] to-[#E74C3C]">
                {t('真正的加拿大课堂', 'School Experience')}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-white/70 text-lg leading-relaxed mb-8 max-w-lg"
            >
              {t(
                '温哥华本地团队运营 · 正式插班上课 · 精选寄宿家庭 · 全程中文安全保障',
                'Operated by a local Vancouver team · Authentic school enrollment · Vetted homestays · Full bilingual safety support'
              )}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/programs"
                className="px-8 py-4 bg-[#C0392B] hover:bg-[#E74C3C] text-white font-bold rounded-xl transition-all hover:shadow-2xl hover:shadow-red-900/40 hover:scale-105 active:scale-95 text-base"
              >
                {t('🎓 探索项目', '🎓 Explore Programs')}
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold rounded-xl backdrop-blur-sm transition-all hover:scale-105 active:scale-95 text-base"
              >
                {t('💬 免费咨询', '💬 Free Consultation')}
              </Link>
            </motion.div>
          </div>

          {/* Right: Stats cards */}
          <div className="hidden lg:flex flex-col gap-4">
            {[
              { icon: '🏫', stat: '1,200+', label: { zh: '服务学员', en: 'Students Served' }, tag: { zh: '核心优势', en: 'Core Strength' } },
              { icon: '🏠', stat: '80+', label: { zh: '寄宿家庭', en: 'Host Families' }, tag: { zh: '安全放心', en: 'Safe & Caring' } },
              { icon: '⭐', stat: '98%', label: { zh: '家长满意度', en: 'Parent Satisfaction' }, tag: { zh: '口碑保证', en: 'Proven Track Record' } },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.6 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 flex items-center gap-4 hover:bg-white/15 transition-colors"
              >
                <div className="text-4xl">{item.icon}</div>
                <div className="flex-1">
                  <div className="text-white font-black text-2xl">{item.stat}</div>
                  <div className="text-white/70 text-sm">{t(item.label.zh, item.label.en)}</div>
                </div>
                <span className="bg-[#C0392B]/20 border border-[#C0392B]/30 text-white/80 text-xs px-3 py-1 rounded-full">
                  {t(item.tag.zh, item.tag.en)}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs tracking-widest uppercase">{t('向下滚动', 'Scroll')}</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 border-2 border-white/30 rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
