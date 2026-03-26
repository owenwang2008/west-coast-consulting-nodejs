'use client'

import { useLang } from '@/lib/LanguageContext'
import AnimatedSection from '@/components/ui/AnimatedSection'

const features = [
  {
    icon: '🎓',
    title: { zh: '真实课堂插班', en: 'Authentic Classrooms' },
    desc: { zh: '在合作学校正式插班上课，非旅游式参观，体验真实加拿大教育环境', en: 'Officially enrolled in partner schools — real Canadian education, not tourist visits' },
  },
  {
    icon: '🏡',
    title: { zh: '精选寄宿家庭', en: 'Curated Homestays' },
    desc: { zh: '严格背景审查，定期家访，80+固定合作家庭，全程中文沟通联络', en: '80+ vetted families with background checks, regular inspections, bilingual communication' },
  },
  {
    icon: '🛡️',
    title: { zh: '全程安全保障', en: 'Full Safety Coverage' },
    desc: { zh: '24/7双语紧急热线，学生医疗保险，每日安全打卡，家长实时推送', en: '24/7 bilingual emergency line, medical insurance, daily safety check-ins, parent updates' },
  },
  {
    icon: '🌿',
    title: { zh: '温哥华本地团队', en: 'Local Vancouver Team' },
    desc: { zh: '创始人毕业于UBC，10年以上在地运营经验，双语双文化专业团队', en: 'Founder graduated from UBC, 10+ years local expertise, fully bicultural team' },
  },
]

export default function Features() {
  const { t } = useLang()

  return (
    <section className="bg-[#0D2818] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <h2 className="text-white font-black text-3xl md:text-4xl mb-3">
            {t('为什么选择', 'Why Choose')} <span className="text-[#C0392B]">{t('西岸游学', 'West Coast')}</span>
          </h2>
          <p className="text-white/50 text-lg">{t('十年深耕温哥华，只做最专业的游学服务', 'Ten years in Vancouver, dedicated to the most professional study tour experience')}</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-7 transition-all duration-300 group h-full">
                <div className="text-5xl mb-5 group-hover:scale-110 transition-transform duration-300">{f.icon}</div>
                <h3 className="text-white font-bold text-lg mb-3">{t(f.title.zh, f.title.en)}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{t(f.desc.zh, f.desc.en)}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
