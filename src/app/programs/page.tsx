'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLang } from '@/lib/LanguageContext'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { IMAGES } from '@/lib/images'

const programs = [
  {
    href: '/programs/short',
    color: 'from-[#1B4332] to-[#2D6A4F]',
    badge: { zh: '⭐ 最受欢迎', en: '⭐ Most Popular' },
    name: { zh: '枫叶启航营', en: 'Maple Explorer Camp' },
    tagline: { zh: '初次出境，开启探索', en: 'First Step into Canada' },
    duration: { zh: '14天', en: '14 Days' },
    age: { zh: '8-15岁', en: 'Ages 8-15' },
    price: { zh: '¥19,800 起', en: 'From CAD 3,800' },
    image: IMAGES.classroom,
    highlights: [
      { zh: '学校课堂插班2-3天', en: '2-3 days classroom immersion' },
      { zh: 'UBC/SFU校园参观', en: 'UBC/SFU campus tours' },
      { zh: '惠斯勒一日游', en: 'Whistler day trip' },
      { zh: '寄宿家庭14晚', en: '14-night homestay' },
    ],
    ideal: { zh: '适合：首次出国、初次游学体验的8-15岁中小学生', en: 'Ideal for: First-time travelers, students ages 8-15 seeking their first study tour experience' },
  },
  {
    href: '/programs/medium',
    color: 'from-[#7B2D00] to-[#C0392B]',
    badge: { zh: '🔥 深度体验', en: '🔥 Deep Immersion' },
    name: { zh: '枫叶深浸营', en: 'Maple Immersion Camp' },
    tagline: { zh: '深度融入，真实体验', en: 'Deep Immersion, Real Experience' },
    duration: { zh: '4-6周', en: '4-6 Weeks' },
    age: { zh: '10-16岁', en: 'Ages 10-16' },
    price: { zh: '¥35,000 起', en: 'From CAD 6,500' },
    image: IMAGES.campus,
    highlights: [
      { zh: '合作学校全程插班', en: 'Full-duration school enrollment' },
      { zh: '维多利亚岛周末游', en: 'Victoria Island trip' },
      { zh: 'STEM研讨工作坊', en: 'STEM workshops' },
      { zh: '详细学业报告单', en: 'Detailed academic report' },
    ],
    ideal: { zh: '适合：有一定英语基础，希望深度体验加拿大教育的10-16岁学生', en: 'Ideal for: Students ages 10-16 with some English foundation, seeking deep Canadian education immersion' },
  },
  {
    href: '/programs/long',
    color: 'from-[#1a1a4e] to-[#2d2d8f]',
    badge: { zh: '👑 精英赛道', en: '👑 Elite Track' },
    name: { zh: '枫叶学者营', en: 'Maple Scholar Program' },
    tagline: { zh: '精英规划，领先起跑', en: 'Elite Planning, Head Start' },
    duration: { zh: '4-5个月', en: '4-5 Months' },
    age: { zh: '12-18岁', en: 'Ages 12-18' },
    price: { zh: '¥80,000 起', en: 'From CAD 15,000' },
    image: IMAGES.graduationCeremony,
    highlights: [
      { zh: '完整学期+官方成绩单', en: 'Full semester + official transcript' },
      { zh: '个性化升学规划', en: 'Personalized college planning' },
      { zh: '大学招生官见面会', en: 'University admissions meetings' },
      { zh: '社区服务时数', en: 'Community service hours' },
    ],
    ideal: { zh: '适合：有海外升学规划的12-18岁学生，希望提前体验并规划大学申请', en: 'Ideal for: Students ages 12-18 planning for overseas university, wanting early experience and application planning' },
  },
]

export default function ProgramsPage() {
  const { t } = useLang()

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0D2818] py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <AnimatedSection>
            <h1 className="text-white font-black text-5xl md:text-6xl mb-4">
              {t('三大游学项目', 'Three Study Programs')}
            </h1>
            <p className="text-white/70 text-xl">
              {t('从初次体验到精英深造，每个孩子都能找到最适合自己的方案', 'From first experience to elite development — the perfect program for every child')}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="bg-[#FAF7F2] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {programs.map((p, i) => (
              <AnimatedSection key={p.href} delay={i * 0.1}>
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-400 group">
                  <div className={`grid lg:grid-cols-2 ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                    {/* Image */}
                    <div className={`relative h-64 lg:h-auto ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                      <Image src={p.image} alt={p.name.zh} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className={`absolute inset-0 bg-gradient-to-r ${p.color} opacity-70`} />
                      <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center p-8">
                        <span className="bg-white/20 backdrop-blur-sm border border-white/30 text-sm px-3 py-1 rounded-full mb-4">
                          {t(p.badge.zh, p.badge.en)}
                        </span>
                        <h2 className="font-black text-4xl mb-2">{t(p.name.zh, p.name.en)}</h2>
                        <p className="text-white/80 text-lg">{t(p.tagline.zh, p.tagline.en)}</p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className={`p-10 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <div className="flex flex-wrap gap-4 mb-6">
                        <span className="bg-[#FAF7F2] px-4 py-2 rounded-lg text-sm font-semibold text-[#1B4332]">⏱ {t(p.duration.zh, p.duration.en)}</span>
                        <span className="bg-[#FAF7F2] px-4 py-2 rounded-lg text-sm font-semibold text-[#1B4332]">👤 {t(p.age.zh, p.age.en)}</span>
                        <span className="bg-[#FAF7F2] px-4 py-2 rounded-lg text-sm font-semibold text-[#F0A500]">💰 {t(p.price.zh, p.price.en)}</span>
                      </div>

                      <ul className="space-y-3 mb-6">
                        {p.highlights.map((h, hi) => (
                          <li key={hi} className="flex items-center gap-3 text-[#444]">
                            <span className="w-5 h-5 rounded-full bg-[#1B4332] flex items-center justify-center text-white text-xs flex-shrink-0">✓</span>
                            {t(h.zh, h.en)}
                          </li>
                        ))}
                      </ul>

                      <p className="text-[#888] text-sm mb-8 bg-[#FAF7F2] rounded-xl p-4 border-l-4 border-[#1B4332]">
                        {t(p.ideal.zh, p.ideal.en)}
                      </p>

                      <Link href={p.href} className="inline-flex items-center gap-2 px-8 py-4 bg-[#1B4332] hover:bg-[#0D2818] text-white font-bold rounded-xl transition-all hover:shadow-lg hover:scale-105">
                        {t('查看完整详情', 'View Full Details')} →
                      </Link>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#C0392B] to-[#922b21] py-16 text-center">
        <AnimatedSection>
          <h2 className="text-white font-black text-4xl mb-4">{t('不确定选哪个项目？', 'Not Sure Which Program?')}</h2>
          <p className="text-white/80 text-lg mb-8">{t('免费咨询我们的专业顾问，根据孩子的年龄、英语水平和目标量身推荐', "Talk to our advisors for free — we'll recommend the best fit based on age, English level, and goals")}</p>
          <Link href="/contact" className="inline-block px-10 py-4 bg-white text-[#C0392B] font-black rounded-xl hover:scale-105 transition-transform text-lg">
            {t('免费获取建议', 'Get Free Advice')}
          </Link>
        </AnimatedSection>
      </section>
    </div>
  )
}
