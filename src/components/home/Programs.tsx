'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLang } from '@/lib/LanguageContext'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { IMAGES } from '@/lib/images'

const programs = [
  {
    href: '/programs/short',
    badge: { zh: '⭐ 最受欢迎', en: '⭐ Most Popular' },
    badgeColor: 'bg-amber-500',
    image: IMAGES.classroom,
    name: { zh: '枫叶启航营', en: 'Maple Explorer Camp' },
    duration: { zh: '14 天', en: '14 Days' },
    age: { zh: '8–15 岁', en: 'Ages 8–15' },
    season: { zh: '暑期 / 寒期', en: 'Summer / Winter' },
    price: { zh: '¥19,800', en: 'CAD 3,800' },
    headerGradient: 'from-[#1B4332] to-[#2D6A4F]',
    features: [
      { zh: '2-3所学校课堂插班体验', en: '2-3 school classroom experiences' },
      { zh: 'UBC/SFU 大学校园参观', en: 'UBC/SFU campus tours' },
      { zh: '每日2小时英语强化', en: '2hrs daily English immersion' },
      { zh: '寄宿家庭14晚', en: '14 nights with host family' },
      { zh: '惠斯勒 / 卡皮拉诺一日游', en: 'Whistler / Capilano day trip' },
      { zh: '结营证书颁发', en: 'Completion certificate' },
    ],
  },
  {
    href: '/programs/medium',
    badge: { zh: '🔥 深度体验', en: '🔥 Deep Immersion' },
    badgeColor: 'bg-orange-600',
    image: IMAGES.campus,
    name: { zh: '枫叶深浸营', en: 'Maple Immersion Camp' },
    duration: { zh: '4–6 周', en: '4–6 Weeks' },
    age: { zh: '10–16 岁', en: 'Ages 10–16' },
    season: { zh: '全年招生', en: 'Year-round' },
    price: { zh: '¥35,000', en: 'CAD 6,500' },
    headerGradient: 'from-[#7B2D00] to-[#C0392B]',
    features: [
      { zh: '合作学校全程正式插班', en: 'Full enrollment in partner school' },
      { zh: '3所以上大学校园参观', en: '3+ university campus tours' },
      { zh: '英语学业辅导支持', en: 'Academic tutoring support' },
      { zh: '寄宿家庭全程', en: 'Full-duration homestay' },
      { zh: '维多利亚岛周末游', en: 'Victoria Island weekend trip' },
      { zh: 'STEM研讨工作坊', en: 'STEM workshops & seminars' },
    ],
  },
  {
    href: '/programs/long',
    badge: { zh: '👑 精英赛道', en: '👑 Elite Track' },
    badgeColor: 'bg-purple-700',
    image: IMAGES.campus,
    name: { zh: '枫叶学者营', en: 'Maple Scholar Program' },
    duration: { zh: '4–5 个月', en: '4–5 Months' },
    age: { zh: '12–18 岁', en: 'Ages 12–18' },
    season: { zh: '学期制', en: 'Semester' },
    price: { zh: '¥80,000', en: 'CAD 15,000' },
    headerGradient: 'from-[#1a1a4e] to-[#2d2d8f]',
    features: [
      { zh: '完整学期 + 官方成绩单', en: 'Full semester + official transcript' },
      { zh: '寄宿家庭全程', en: 'Full-duration homestay' },
      { zh: '个性化升学规划咨询', en: 'Personalized college planning' },
      { zh: '大学招生官见面会', en: 'University admissions meetings' },
      { zh: '社区服务志愿时数', en: 'Community service hours' },
      { zh: '期末家长详细报告', en: 'End-of-term parent report' },
    ],
  },
]

export default function Programs() {
  const { t } = useLang()

  return (
    <section className="bg-[#FAF7F2] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block bg-[#1B4332]/10 text-[#1B4332] text-sm font-bold px-4 py-2 rounded-full mb-4">
            {t('三大游学项目', 'Three Program Tiers')}
          </span>
          <h2 className="text-[#1A1A1A] font-black text-4xl md:text-5xl mb-4">
            {t('找到适合孩子的', 'Find the Perfect')}
            <span className="text-[#C0392B]">{t('最佳方案', ' Program')}</span>
          </h2>
          <p className="text-[#555] text-xl max-w-2xl mx-auto">
            {t('从初次体验到精英深造，适合每个年龄段和成长需求', 'From first experience to elite development, for every age and growth need')}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {programs.map((p, i) => (
            <AnimatedSection key={p.href} delay={i * 0.12} className="flex flex-col">
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-400 hover:-translate-y-2 flex flex-col h-full group">
                {/* Image Header */}
                <div className={`relative h-52 bg-gradient-to-br ${p.headerGradient} overflow-hidden`}>
                  <Image
                    src={p.image}
                    alt={p.name.zh}
                    fill
                    className="object-cover opacity-40 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className={`${p.badgeColor} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg`}>
                      {t(p.badge.zh, p.badge.en)}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-black text-2xl">{t(p.name.zh, p.name.en)}</h3>
                    <div className="flex gap-3 mt-1">
                      <span className="text-white/70 text-sm">⏱ {t(p.duration.zh, p.duration.en)}</span>
                      <span className="text-white/70 text-sm">👤 {t(p.age.zh, p.age.en)}</span>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-baseline justify-between mb-5">
                    <div>
                      <div className="text-[#F0A500] font-black text-3xl">{t(p.price.zh, p.price.en)}</div>
                      <div className="text-[#888] text-xs">{t(p.season.zh, p.season.en)}</div>
                    </div>
                  </div>

                  <ul className="space-y-2.5 flex-1 mb-6">
                    {p.features.map((f, fi) => (
                      <li key={fi} className="flex items-start gap-2.5 text-sm text-[#555]">
                        <span className="text-[#1B4332] font-bold mt-0.5">✓</span>
                        {t(f.zh, f.en)}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={p.href}
                    className="block w-full py-3.5 bg-[#1B4332] hover:bg-[#0D2818] text-white font-bold text-center rounded-xl transition-all hover:shadow-lg"
                  >
                    {t('查看详情 →', 'View Details →')}
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-12">
          <Link href="/programs" className="inline-flex items-center gap-2 text-[#1B4332] font-semibold hover:gap-4 transition-all">
            {t('查看所有项目对比', 'Compare All Programs')} <span>→</span>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
