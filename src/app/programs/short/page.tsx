'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLang } from '@/lib/LanguageContext'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { IMAGES } from '@/lib/images'

const itinerary = [
  { day: '1-2', zh: '抵达温哥华，入住寄宿家庭，适应时差，参观史丹利公园', en: 'Arrive in Vancouver, meet host family, settle in, visit Stanley Park' },
  { day: '3-4', zh: '第一所合作学校参观与课堂体验，英语强化课程第一周', en: 'First partner school visit and classroom experience, English immersion Week 1' },
  { day: '5', zh: 'UBC大学校园参观，了解加拿大顶尖大学', en: "UBC campus tour, discover Canada's top university" },
  { day: '6-7', zh: '周末：惠斯勒一日游（滑雪/夏季户外活动），家庭活动', en: 'Weekend: Whistler day trip (skiing/summer activities), family activities' },
  { day: '8-9', zh: '第二所合作学校深度课堂体验，英语强化课程第二周', en: 'Second partner school deep classroom experience, English immersion Week 2' },
  { day: '10', zh: 'SFU西蒙菲莎大学校园参观，STEM主题工作坊', en: 'SFU campus tour, STEM-themed workshop' },
  { day: '11', zh: '卡皮拉诺吊桥公园，格兰维尔岛市场文化体验', en: 'Capilano Suspension Bridge, Granville Island Market cultural experience' },
  { day: '12-13', zh: '第三所学校可选课堂体验，文化交流研讨会，总结分享', en: 'Optional 3rd school classroom experience, cultural exchange seminar, reflection sharing' },
  { day: '14', zh: '结营证书颁发典礼，家庭道别，返回中国', en: 'Completion certificate ceremony, family farewell, return to China' },
]

const included = [
  { zh: '寄宿家庭住宿（含早晚餐）', en: 'Homestay accommodation (breakfast & dinner included)' },
  { zh: '每日英语强化课程（2小时/天）', en: 'Daily English immersion classes (2 hrs/day)' },
  { zh: '2-3所学校课堂插班安排', en: '2-3 partner school classroom placements' },
  { zh: '全程行程活动费用', en: 'All itinerary activity fees' },
  { zh: '接机+机场送行', en: 'Airport pickup & drop-off' },
  { zh: '全程双语助教陪同', en: 'Full-time bilingual teaching assistant' },
  { zh: '学生意外保险', en: 'Student accident insurance' },
  { zh: '结营证书', en: 'Completion certificate' },
  { zh: '每日家长微信更新', en: 'Daily WeChat updates for parents' },
]

const excluded = [
  { zh: '国际往返机票', en: 'International round-trip airfare' },
  { zh: '中午午餐费用', en: 'Lunch expenses' },
  { zh: '个人零花钱', en: 'Personal spending money' },
  { zh: '签证及护照费用', en: 'Visa and passport fees' },
]

const faqs = [
  {
    q: { zh: '孩子英语不好可以参加吗？', en: 'Can my child join if their English is not strong?' },
    a: { zh: '完全可以。14天项目设计为初级英语友好，课堂插班以观摩和体验为主，全程配备双语助教，孩子可随时得到中文支持。', en: 'Absolutely. The 14-day program is designed to be beginner-English friendly. Classroom placements focus on observation and experience, and bilingual assistants are available throughout for Chinese support at any time.' },
  },
  {
    q: { zh: '孩子第一次出国，安全吗？', en: 'Is it safe for a first-time traveler?' },
    a: { zh: '安全是我们的最高优先级。孩子从抵达温哥华起，全程由我们的双语工作人员陪同，入住经过严格审查的寄宿家庭，每日向家长发送微信更新和照片。', en: "Safety is our highest priority. From the moment your child arrives in Vancouver, our bilingual staff accompany them throughout. They stay with rigorously vetted host families, and we send daily WeChat updates and photos to parents." },
  },
  {
    q: { zh: '课堂插班是什么意思？', en: 'What does classroom immersion mean?' },
    a: { zh: '我们与温哥华30多所本地学校合作，孩子可以真正坐进加拿大教室，与本地同学一起上课（英语、体育、艺术等科目），而不只是参观校园。', en: 'We partner with 30+ local Vancouver schools. Your child actually sits in Canadian classrooms and attends lessons alongside local students (English, PE, Arts, etc.) — not just a campus tour.' },
  },
  {
    q: { zh: '签证怎么办理？', en: 'How do I handle the visa?' },
    a: { zh: '我们会提供完整的签证申请材料清单和录取证明文件，协助您准备申请材料。具体费用和时间线因个人情况而异，建议提前2-3个月开始准备。', en: 'We provide a complete visa document checklist and enrollment letters to support your application. Costs and timelines vary by individual — we recommend starting 2-3 months in advance.' },
  },
  {
    q: { zh: '团队规模是多少？', en: 'How large are the groups?' },
    a: { zh: '每批次限额15-20名学生，确保每位孩子都能得到充分的个人关注。师生比约为1:5。', en: 'Each cohort is capped at 15-20 students to ensure every child receives adequate individual attention. Our staff-to-student ratio is approximately 1:5.' },
  },
]

export default function ShortProgramPage() {
  const { t } = useLang()

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative bg-[#0D2818] py-24 overflow-hidden">
        <Image src={IMAGES.classroom} alt="Classroom" fill className="object-cover opacity-20" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <AnimatedSection>
            <span className="inline-block bg-amber-500 text-white text-sm font-bold px-4 py-2 rounded-full mb-6">
              ⭐ {t('最受欢迎项目', 'Most Popular Program')}
            </span>
            <h1 className="text-white font-black text-5xl md:text-6xl mb-4">
              {t('枫叶启航营', 'Maple Explorer Camp')}
            </h1>
            <p className="text-white/70 text-xl mb-8">
              {t('14天深度游学 · 让孩子真正走进加拿大课堂', '14-Day Study Tour · Real Canadian Classroom Experience')}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-white/10 border border-white/20 text-white px-5 py-2 rounded-full text-sm">
                ⏱ {t('14天', '14 Days')}
              </span>
              <span className="bg-white/10 border border-white/20 text-white px-5 py-2 rounded-full text-sm">
                👤 {t('8-15岁', 'Ages 8-15')}
              </span>
              <span className="bg-white/10 border border-white/20 text-white px-5 py-2 rounded-full text-sm">
                🗓 {t('暑期/寒期', 'Summer/Winter')}
              </span>
              <span className="bg-[#F0A500]/20 border border-[#F0A500]/40 text-[#F0A500] px-5 py-2 rounded-full text-sm font-bold">
                💰 {t('¥19,800 起', 'From CAD 3,800')}
              </span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Program Overview */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: '📅', label: { zh: '项目时长', en: 'Duration' }, value: { zh: '14天', en: '14 Days' } },
                { icon: '🎒', label: { zh: '适合年龄', en: 'Ages' }, value: { zh: '8–15岁', en: 'Ages 8–15' } },
                { icon: '🗓', label: { zh: '出发季节', en: 'Season' }, value: { zh: '暑期 / 寒期', en: 'Summer / Winter' } },
                { icon: '💰', label: { zh: '参考费用', en: 'Price' }, value: { zh: '¥19,800 起', en: 'From CAD 3,800' } },
              ].map((item, i) => (
                <div key={i} className="bg-[#FAF7F2] rounded-2xl p-6 text-center">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <div className="text-[#888] text-xs mb-1">{t(item.label.zh, item.label.en)}</div>
                  <div className="text-[#1B4332] font-black text-lg">{t(item.value.zh, item.value.en)}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Itinerary */}
      <section className="bg-[#FAF7F2] py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-[#1A1A1A] font-black text-4xl mb-3">
              {t('14天行程详情', '14-Day Itinerary')}
            </h2>
            <p className="text-[#555] text-lg">
              {t('每一天都经过精心设计，学习与体验相互融合', 'Every day is carefully designed, blending learning with authentic experiences')}
            </p>
          </AnimatedSection>

          <div className="space-y-4">
            {itinerary.map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <div className="bg-white rounded-2xl p-5 shadow-sm flex items-start gap-5 hover:shadow-md transition-shadow">
                  <div className="flex-shrink-0 w-20 h-12 bg-[#1B4332] rounded-xl flex items-center justify-center text-white font-black text-sm">
                    {t(`第${item.day}天`, `Day ${item.day}`)}
                  </div>
                  <div className="flex-1 pt-0.5">
                    <p className="text-[#333] leading-relaxed">{t(item.zh, item.en)}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Included / Excluded */}
      <section className="bg-[#0D2818] py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-white font-black text-4xl">
              {t('费用说明', 'What\'s Covered')}
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-10">
            <AnimatedSection direction="left">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                <h3 className="text-white font-black text-2xl mb-6">✅ {t('费用包含', 'What\'s Included')}</h3>
                <ul className="space-y-3">
                  {included.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/70">
                      <span className="text-green-400 mt-0.5 flex-shrink-0">✓</span>
                      {t(item.zh, item.en)}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                <h3 className="text-white font-black text-2xl mb-6">❌ {t('费用不含', 'Not Included')}</h3>
                <ul className="space-y-3">
                  {excluded.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/50">
                      <span className="text-red-400 mt-0.5 flex-shrink-0">✗</span>
                      {t(item.zh, item.en)}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#FAF7F2] py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-[#1A1A1A] font-black text-4xl mb-3">
              {t('常见问题', 'Frequently Asked Questions')}
            </h2>
            <p className="text-[#555] text-lg">
              {t('家长最关心的问题，我们一一解答', 'Answers to the questions parents ask most')}
            </p>
          </AnimatedSection>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <AnimatedSection key={i} delay={i * 0.07}>
                <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-[#1B4332] font-bold text-lg mb-3">
                    Q: {t(faq.q.zh, faq.q.en)}
                  </h3>
                  <p className="text-[#555] leading-relaxed">
                    {t(faq.a.zh, faq.a.en)}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#C0392B] to-[#922b21] py-20 text-center">
        <AnimatedSection>
          <h2 className="text-white font-black text-4xl mb-4">
            {t('为孩子预留名额', 'Reserve a Spot for Your Child')}
          </h2>
          <p className="text-white/80 text-lg mb-8">
            {t('暑期名额有限，请尽早报名咨询', 'Summer spots are limited — contact us early to secure enrollment')}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="px-10 py-4 bg-white text-[#C0392B] font-black rounded-xl hover:scale-105 transition-transform text-lg"
            >
              {t('立即报名咨询', 'Enroll Now')}
            </Link>
            <Link
              href="/programs"
              className="px-10 py-4 border-2 border-white/50 text-white font-bold rounded-xl hover:bg-white/10 transition-all text-lg"
            >
              {t('查看其他项目', 'View Other Programs')}
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  )
}
