'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLang } from '@/lib/LanguageContext'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { IMAGES } from '@/lib/images'

const selectionSteps = [
  { step: '01', icon: '📋', title: { zh: '申请审核', en: 'Application Review' }, desc: { zh: '家庭提交详细申请，包括居住环境、家庭成员、兴趣爱好等信息', en: 'Families submit detailed applications including home environment, family members, and interests' } },
  { step: '02', icon: '🔍', title: { zh: '背景调查', en: 'Background Check' }, desc: { zh: '对所有成年家庭成员进行犯罪记录调查，确保零风险', en: 'Criminal background checks on all adult family members to ensure zero risk' } },
  { step: '03', icon: '🏡', title: { zh: '家访检查', en: 'Home Inspection' }, desc: { zh: '专业团队上门检查居住环境，确保卧室、卫浴等设施符合标准', en: 'Professional team inspects the home, ensuring bedroom, bathroom, and facilities meet standards' } },
  { step: '04', icon: '💬', title: { zh: '面谈评估', en: 'Personal Interview' }, desc: { zh: '与家庭成员深入面谈，评估沟通能力、文化理解度和接待意愿', en: 'In-depth interviews to assess communication, cultural understanding, and hosting willingness' } },
  { step: '05', icon: '📚', title: { zh: '培训指导', en: 'Training' }, desc: { zh: '提供文化差异、青少年心理、饮食禁忌等专业培训课程', en: 'Professional training on cultural differences, adolescent psychology, and dietary needs' } },
  { step: '06', icon: '♻️', title: { zh: '持续监督', en: 'Ongoing Monitoring' }, desc: { zh: '定期家访与学生访谈，确保持续高质量的住宿体验', en: 'Regular home visits and student interviews to ensure consistently high-quality experiences' } },
]

const included = [
  { icon: '🍳', zh: '每日早餐和晚餐', en: 'Daily breakfast and dinner' },
  { icon: '📶', zh: '免费WiFi', en: 'Free WiFi' },
  { icon: '🛏️', zh: '独立卧室（部分家庭）', en: 'Private bedroom (most families)' },
  { icon: '👕', zh: '洗衣服务（每周）', en: 'Laundry service (weekly)' },
  { icon: '🚌', zh: '上下学交通协助', en: 'School transportation assistance' },
  { icon: '🎉', zh: '家庭周末活动参与', en: 'Family weekend activities' },
  { icon: '💬', zh: '24/7中文紧急联络', en: '24/7 bilingual emergency contact' },
  { icon: '🔄', zh: '备用家庭预案', en: 'Backup host family on standby' },
]

const typicalDay = [
  { time: { zh: '7:00', en: '7:00 AM' }, activity: { zh: '寄宿家庭提供早餐，家庭成员共进早餐', en: 'Host family serves breakfast, shared morning meal' } },
  { time: { zh: '8:00', en: '8:00 AM' }, activity: { zh: '前往合作学校参加课程', en: 'Head to partner school for classes' } },
  { time: { zh: '15:30', en: '3:30 PM' }, activity: { zh: '放学，部分日子有英语强化课', en: 'School ends, English immersion class on select days' } },
  { time: { zh: '17:30', en: '5:30 PM' }, activity: { zh: '返回寄宿家庭，自由活动', en: 'Return to homestay, free time' } },
  { time: { zh: '18:30', en: '6:30 PM' }, activity: { zh: '与家庭共进晚餐，交流一天见闻', en: "Dinner with family, share the day's experiences" } },
  { time: { zh: '20:00', en: '8:00 PM' }, activity: { zh: '完成作业，个人时间，与家人休闲', en: 'Homework, personal time, relaxing with family' } },
  { time: { zh: '22:00', en: '10:00 PM' }, activity: { zh: '就寝（年幼学生更早）', en: 'Bedtime (earlier for younger students)' } },
]

const safetyMeasures = [
  { icon: '📞', title: { zh: '24/7紧急热线', en: '24/7 Emergency Hotline' }, desc: { zh: '全天候中英文双语紧急联络热线，随时为学生和家长提供支持', en: 'Round-the-clock bilingual emergency hotline providing support for students and parents at all times' } },
  { icon: '✅', title: { zh: '每日签到', en: 'Daily Check-ins' }, desc: { zh: '学生每日通过APP向管理老师报平安，确保实时掌握学生动态', en: 'Students check in daily via app with supervisors, ensuring real-time awareness of student wellbeing' } },
  { icon: '🏠', title: { zh: '备用家庭预案', en: 'Backup Family Protocol' }, desc: { zh: '每位学生都有备用寄宿家庭方案，出现问题可立即安排转换', en: 'Every student has a backup host family arrangement for immediate transfer if any issues arise' } },
  { icon: '👨‍👩‍👧', title: { zh: '驻地管理老师', en: 'On-site Supervisors' }, desc: { zh: '专业中方管理老师全程驻守温哥华，随时处理学生事务', en: 'Professional Chinese supervisors stationed in Vancouver full-time to handle student affairs' } },
]

export default function HomestayPage() {
  const { t } = useLang()

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative bg-[#0D2818] py-24 overflow-hidden">
        <Image src={IMAGES.homestay} alt="Homestay" fill className="object-cover opacity-25" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <AnimatedSection>
            <span className="inline-block bg-[#C0392B]/20 border border-[#C0392B]/30 text-white/80 text-sm px-4 py-2 rounded-full mb-6">
              🏡 {t('寄宿家庭', 'Host Families')}
            </span>
            <h1 className="text-white font-black text-5xl md:text-6xl mb-4">
              {t('精选寄宿家庭', 'Curated Host Families')}
            </h1>
            <p className="text-white/70 text-xl">
              {t(
                '每一个寄宿家庭都经过我们严格筛选，让孩子在异国他乡感受到家的温暖',
                'Every host family is rigorously vetted to ensure your child feels the warmth of home far from home'
              )}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#1B4332] py-12">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-3 gap-8 text-center">
          {[
            { num: '80+', label: { zh: '固定合作家庭', en: 'Partner Families' } },
            { num: '6', label: { zh: '道严格筛选程序', en: 'Vetting Steps' } },
            { num: '100%', label: { zh: '背景调查通过', en: 'Background Checked' } },
          ].map((stat, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="text-white font-black text-4xl mb-1">{stat.num}</div>
              <div className="text-white/60 text-sm">{t(stat.label.zh, stat.label.en)}</div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Selection Process */}
      <section className="bg-[#FAF7F2] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-[#1A1A1A] font-black text-4xl md:text-5xl mb-4">
              {t('六步严格筛选流程', '6-Step Vetting Process')}
            </h2>
            <p className="text-[#555] text-xl">
              {t('不是每个申请的家庭都能成为我们的寄宿家庭', 'Not every applicant family becomes one of our host families')}
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectionSteps.map((step, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-lg transition-all group h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <span className="text-3xl">{step.icon}</span>
                    <span className="text-[#1B4332]/20 font-black text-5xl leading-none">{step.step}</span>
                  </div>
                  <h3 className="text-[#1A1A1A] font-bold text-lg mb-2">{t(step.title.zh, step.title.en)}</h3>
                  <p className="text-[#666] text-sm leading-relaxed">{t(step.desc.zh, step.desc.en)}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Typical Day */}
      <section className="bg-[#0D2818] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-white font-black text-4xl mb-3">
              {t('寄宿生活一天', 'A Typical Day with Your Host Family')}
            </h2>
            <p className="text-white/60 text-lg">
              {t('从早到晚，每一刻都是成长的机会', 'From morning to night, every moment is an opportunity to grow')}
            </p>
          </AnimatedSection>
          <div className="space-y-4">
            {typicalDay.map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <div className="flex items-start gap-5 bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/8 transition-colors">
                  <div className="w-20 text-[#F0A500] font-bold text-sm flex-shrink-0 pt-0.5">
                    {t(item.time.zh, item.time.en)}
                  </div>
                  <div className="w-px self-stretch bg-white/20 flex-shrink-0" />
                  <p className="text-white/70 text-sm leading-relaxed">{t(item.activity.zh, item.activity.en)}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="bg-[#FAF7F2] py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-[#1A1A1A] font-black text-4xl mb-4">
              {t('寄宿服务包含', 'Homestay Services Include')}
            </h2>
            <p className="text-[#555] text-lg">
              {t('一切为了让孩子安心、舒适地生活', 'Everything designed so your child can live comfortably and confidently')}
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {included.map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.06}>
                <div className="bg-white rounded-2xl p-5 text-center shadow-sm hover:shadow-md transition-shadow h-full flex flex-col items-center justify-center">
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <p className="text-[#444] text-sm leading-snug">{t(item.zh, item.en)}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Measures */}
      <section className="bg-[#1B4332] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-white font-black text-4xl mb-4">
              {t('安全保障措施', 'Safety & Security Measures')}
            </h2>
            <p className="text-white/60 text-lg">
              {t('孩子的安全是我们最高优先级', "Your child's safety is our highest priority")}
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {safetyMeasures.map((measure, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="bg-white/10 border border-white/20 rounded-2xl p-6 flex gap-5 hover:bg-white/15 transition-colors">
                  <div className="text-4xl flex-shrink-0">{measure.icon}</div>
                  <div>
                    <h3 className="text-white font-bold text-lg mb-2">{t(measure.title.zh, measure.title.en)}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{t(measure.desc.zh, measure.desc.en)}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Family Photo Section */}
      <section className="bg-[#FAF7F2] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
                <Image src={IMAGES.family} alt="Host Family" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D2818]/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white font-bold text-lg">
                    {t('真实的加拿大家庭生活体验', 'Authentic Canadian Family Life Experience')}
                  </p>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.15}>
              <div className="space-y-6">
                <h2 className="text-[#1A1A1A] font-black text-4xl">
                  {t('不只是住所，更是第二个家', 'Not Just a Place to Stay — A Second Home')}
                </h2>
                <p className="text-[#555] text-lg leading-relaxed">
                  {t(
                    '我们的寄宿家庭不仅提供住所，更是孩子融入加拿大文化的桥梁。家庭成员会带孩子参与当地社区活动、节日庆典和家庭传统，让孩子真正体验地道的加拿大生活方式。',
                    'Our host families do more than provide accommodation — they serve as bridges for children to immerse in Canadian culture. Family members include students in local community events, holiday celebrations, and family traditions, giving them an authentic Canadian experience.'
                  )}
                </p>
                <ul className="space-y-3">
                  {[
                    { zh: '参与家庭节日庆典（感恩节、圣诞节等）', en: 'Participate in family holidays (Thanksgiving, Christmas, etc.)' },
                    { zh: '周末本地探索活动', en: 'Weekend local exploration activities' },
                    { zh: '学习地道英语口语和表达', en: 'Learn authentic English expressions and idioms' },
                    { zh: '体验加拿大饮食文化', en: 'Experience Canadian food and dining culture' },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-[#1B4332] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="text-[#444] text-sm">{t(item.zh, item.en)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#C0392B] to-[#922b21] py-16 text-center">
        <AnimatedSection>
          <h2 className="text-white font-black text-4xl mb-4">
            {t('让孩子拥有温暖的第二个家', 'Give Your Child a Warm Second Home')}
          </h2>
          <p className="text-white/80 text-lg mb-8">
            {t('立即联系我们，了解寄宿家庭申请详情', 'Contact us today to learn about the host family application process')}
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-white text-[#C0392B] font-black rounded-xl hover:scale-105 transition-transform text-lg shadow-lg"
          >
            {t('立即咨询', 'Contact Us Now')}
          </Link>
        </AnimatedSection>
      </section>
    </div>
  )
}
