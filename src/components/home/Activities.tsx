'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLang } from '@/lib/LanguageContext'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { IMAGES } from '@/lib/images'

const activities = [
  {
    image: IMAGES.whistler,
    title: { zh: '🎿 惠斯勒冒险', en: '🎿 Whistler Adventure' },
    desc: { zh: '世界级滑雪胜地，夏季徒步皮划艇', en: "World-class skiing, summer hiking & kayaking" },
  },
  {
    image: IMAGES.victoria,
    title: { zh: '🌸 维多利亚岛', en: '🌸 Victoria Island' },
    desc: { zh: '布查特花园，英式建筑，历史小城', en: 'Butchart Gardens, British architecture' },
  },
  {
    image: IMAGES.campus,
    title: { zh: '🎓 UBC / SFU 校园', en: '🎓 UBC / SFU Campus' },
    desc: { zh: '一流大学校园参观，感受大学氛围', en: 'Top university tours, feel the atmosphere' },
  },
  {
    image: IMAGES.capilano,
    title: { zh: '🌲 卡皮拉诺吊桥', en: '🌲 Capilano Bridge' },
    desc: { zh: '温哥华标志性景点，百年历史吊桥', en: "Vancouver's iconic century-old bridge" },
  },
  {
    image: IMAGES.stanleyPark,
    title: { zh: '🏖️ 史丹利公园', en: '🏖️ Stanley Park' },
    desc: { zh: '城市中的绿洲，单车骑行海岸线', en: 'Urban oasis, coastal cycling & beaches' },
  },
  {
    image: IMAGES.scienceLab,
    title: { zh: '🔬 文化交流研讨', en: '🔬 Cultural Workshops' },
    desc: { zh: 'STEM展示，艺术工作坊，环境教育', en: 'STEM demos, art workshops, eco-education' },
  },
]

export default function Activities() {
  const { t } = useLang()

  return (
    <section className="bg-[#F0EBE3] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block bg-[#C0392B]/10 text-[#C0392B] text-sm font-bold px-4 py-2 rounded-full mb-4">
            {t('精彩活动', 'Exciting Activities')}
          </span>
          <h2 className="text-[#1A1A1A] font-black text-4xl md:text-5xl mb-4">
            {t('课堂之外', 'Beyond the Classroom,')}
            <span className="text-[#1B4332]">{t('，体验真实加拿大', ' Experience Real Canada')}</span>
          </h2>
          <p className="text-[#555] text-xl">
            {t('精心设计的课外活动，让学习与探索融为一体', 'Thoughtfully designed extracurricular activities that blend learning with exploration')}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((a, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <div className="relative h-72 rounded-2xl overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-all duration-400">
                <Image
                  src={a.image}
                  alt={a.title.zh}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white font-bold text-lg mb-1">{t(a.title.zh, a.title.en)}</h3>
                  <p className="text-white/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {t(a.desc.zh, a.desc.en)}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-12">
          <Link
            href="/activities"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#1B4332] hover:bg-[#0D2818] text-white font-bold rounded-xl transition-all hover:shadow-xl hover:scale-105"
          >
            {t('查看全部活动', 'View All Activities')} →
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
