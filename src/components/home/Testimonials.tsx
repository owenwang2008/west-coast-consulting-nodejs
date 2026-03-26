'use client'

import { useLang } from '@/lib/LanguageContext'
import AnimatedSection from '@/components/ui/AnimatedSection'

const testimonials = [
  {
    name: { zh: '李女士 · 北京', en: 'Ms. Li · Beijing' },
    program: { zh: '枫叶启航营 2023', en: 'Maple Explorer Camp 2023' },
    avatar: '李',
    avatarBg: 'from-green-700 to-green-500',
    text: { zh: '女儿回来后英语进步明显，最重要的是自信心提升了很多。寄宿家庭非常温暖，每天都有中文客服更新消息，让我们家长完全放心。', en: "My daughter's English improved noticeably, but more importantly her confidence grew tremendously. The host family was so warm, and daily bilingual updates put us completely at ease." },
    stars: 5,
  },
  {
    name: { zh: '张先生 · 上海', en: 'Mr. Zhang · Shanghai' },
    program: { zh: '枫叶深浸营 2023', en: 'Maple Immersion Camp 2023' },
    avatar: '张',
    avatarBg: 'from-red-800 to-red-600',
    text: { zh: '儿子真正在加拿大学校上课，感受到了和国内完全不同的课堂氛围。他开始喜欢上学了！团队非常专业，行程安排也很合理周到。', en: 'My son attended a real Canadian school and experienced a completely different classroom culture. He fell in love with learning! The team was incredibly professional and thoughtful.' },
    stars: 5,
  },
  {
    name: { zh: '陈同学 · 广州（现就读UBC）', en: 'Chen · Guangzhou (Now at UBC)' },
    program: { zh: '枫叶学者营 2022', en: 'Maple Scholar Program 2022' },
    avatar: '陈',
    avatarBg: 'from-purple-800 to-purple-600',
    text: { zh: '完整的一学期让我真正融入了加拿大生活，改变了我的世界观。升学咨询帮我制定了完整的申请策略，现在已经在UBC就读了！', en: "A full semester truly immersed me in Canadian life and changed my worldview. The college planning advice was invaluable — now I'm studying at UBC!" },
    stars: 5,
  },
]

export default function Testimonials() {
  const { t } = useLang()

  return (
    <section className="bg-[#FAF7F2] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block bg-[#F0A500]/15 text-[#c48000] text-sm font-bold px-4 py-2 rounded-full mb-4">
            {t('真实口碑', 'Real Reviews')}
          </span>
          <h2 className="text-[#1A1A1A] font-black text-4xl md:text-5xl">
            {t('家长 & 学员', 'What Parents &')}
            <span className="text-[#C0392B]">{t('怎么说', ' Students Say')}</span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.12} direction={i === 0 ? 'left' : i === 2 ? 'right' : 'up'}>
              <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col relative overflow-hidden">
                {/* Big quote decoration */}
                <div className="absolute top-4 right-6 text-[8rem] font-black text-[#1B4332]/5 leading-none select-none">&ldquo;</div>

                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: item.stars }).map((_, si) => (
                    <span key={si} className="text-[#F0A500] text-lg">★</span>
                  ))}
                </div>

                {/* Text */}
                <p className="text-[#444] leading-relaxed flex-1 mb-6 relative z-10">
                  &ldquo;{t(item.text.zh, item.text.en)}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.avatarBg} flex items-center justify-center text-white font-black text-lg shadow-md`}>
                    {item.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-[#1A1A1A] text-sm">{t(item.name.zh, item.name.en)}</div>
                    <div className="text-[#888] text-xs">{t(item.program.zh, item.program.en)}</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
