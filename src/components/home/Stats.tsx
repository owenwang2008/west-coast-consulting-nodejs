'use client'

import Image from 'next/image'
import { useLang } from '@/lib/LanguageContext'
import AnimatedSection from '@/components/ui/AnimatedSection'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { IMAGES } from '@/lib/images'

const stats = [
  { value: 1200, suffix: '+', label: { zh: '服务学员', en: 'Students Served' }, icon: '👨‍🎓' },
  { value: 10, suffix: '+', label: { zh: '年专业经验', en: 'Years of Expertise' }, icon: '🏆' },
  { value: 30, suffix: '+', label: { zh: '合作学校与机构', en: 'Partner Schools' }, icon: '🏫' },
  { value: 98, suffix: '%', label: { zh: '家长满意度', en: 'Parent Satisfaction' }, icon: '❤️' },
]

export default function Stats() {
  const { t } = useLang()

  return (
    <section className="relative py-28 overflow-hidden">
      <Image
        src={IMAGES.stats}
        alt="Vancouver"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#0D2818]/88" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-white font-black text-4xl md:text-5xl mb-3">
            {t('十年沉淀，数字见证', 'A Decade of Excellence')}
          </h2>
          <p className="text-white/50 text-lg">
            {t('每一个数字背后，都是一个孩子改变的人生故事', 'Behind every number is a child whose life was transformed')}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <AnimatedSection key={i} delay={i * 0.1} className="text-center">
              <div className="text-5xl mb-3">{s.icon}</div>
              <div className="text-white font-black mb-2" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
                <AnimatedCounter target={s.value} suffix={s.suffix} />
              </div>
              <div className="text-white/60 text-base">{t(s.label.zh, s.label.en)}</div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
