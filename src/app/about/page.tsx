'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLang } from '@/lib/LanguageContext'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { IMAGES } from '@/lib/images'

const team = [
  {
    name: { zh: '李明珠 (Jennie Yuan)', en: 'Jennie Yuan (李明珠)' },
    role: { zh: '创始人 & 总裁', en: 'Founder & President' },
    bio: { zh: 'UBC教育学硕士，12年温哥华教育行业经验，致力于为中国学生提供最真实的加拿大教育体验。', en: "Master's in Education from UBC, 12 years in Vancouver's education sector, dedicated to providing authentic Canadian experiences for Chinese students." },
    avatar: '👩',
    avatarBg: 'from-green-700 to-green-500',
  },
  {
    name: { zh: '陈建明 (David Chen)', en: 'David Chen (陈建明)' },
    role: { zh: '学术总监', en: 'Academic Director' },
    bio: { zh: '前温哥华公立学校教师，8年教学经验，专注课程设计与学术支持。', en: 'Former Vancouver public school teacher with 8 years experience, focused on curriculum design and academic support.' },
    avatar: '👨',
    avatarBg: 'from-blue-700 to-blue-500',
  },
  {
    name: { zh: '王晓雯 (Xiaowen Wang)', en: 'Xiaowen Wang (王晓雯)' },
    role: { zh: '升学规划顾问', en: 'College Planning Advisor' },
    bio: { zh: 'IECA认证升学顾问，帮助百余名学生成功申请北美顶尖高校。', en: 'IECA-certified college counselor, helped 100+ students gain admission to top North American universities.' },
    avatar: '👩',
    avatarBg: 'from-purple-700 to-purple-500',
  },
  {
    name: { zh: '张凯文 (Kevin Zhang)', en: 'Kevin Zhang (张凯文)' },
    role: { zh: '运营总监', en: 'Operations Manager' },
    bio: { zh: 'BC省儿童保育认证，负责所有项目的安全运营与学生日常管理。', en: 'BC Child Care certified, responsible for all program safety operations and student daily management.' },
    avatar: '👨',
    avatarBg: 'from-orange-700 to-orange-500',
  },
  {
    name: { zh: '刘艾米 (Amy Liu)', en: 'Amy Liu (刘艾米)' },
    role: { zh: '寄宿家庭协调员', en: 'Homestay Coordinator' },
    bio: { zh: '管理80+经过严格审查的寄宿家庭，确保每位学生都有安全温暖的家庭环境。', en: 'Manages 80+ rigorously vetted host families, ensuring every student has a safe and warm home environment.' },
    avatar: '👩',
    avatarBg: 'from-pink-700 to-pink-500',
  },
  {
    name: { zh: 'Tom Morrison', en: 'Tom Morrison' },
    role: { zh: '学校联络官', en: 'School Liaison Officer' },
    bio: { zh: '前温哥华小学校长，与30+本地学校建立了深厚的合作关系，负责课程对接。', en: 'Former Vancouver elementary school principal, built partnerships with 30+ local schools, coordinates curriculum placement.' },
    avatar: '👨',
    avatarBg: 'from-teal-700 to-teal-500',
  },
]

const values = [
  { icon: '🎯', title: { zh: '真实性', en: 'Authenticity' }, desc: { zh: '我们提供真正的课堂体验，而非旅游式参观', en: 'We deliver genuine classroom experiences, not tourist visits' } },
  { icon: '🛡️', title: { zh: '安全第一', en: 'Safety First' }, desc: { zh: '学生安全是我们运营的最高优先级', en: "Student safety is our highest operational priority" } },
  { icon: '🤝', title: { zh: '用心服务', en: 'Heartfelt Service' }, desc: { zh: '把每个学生当作自己的孩子一样照顾', en: 'We care for every student as if they were our own child' } },
  { icon: '🌱', title: { zh: '持续成长', en: 'Continuous Growth' }, desc: { zh: '不断改进服务，追求卓越教育体验', en: 'Continuously improving our service to achieve excellence' } },
]

export default function AboutPage() {
  const { t } = useLang()

  return (
    <div className="pt-20">
      {/* Page Hero */}
      <section className="relative bg-[#0D2818] py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image src={IMAGES.about} alt="About" fill className="object-cover" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <span className="inline-block bg-[#C0392B]/20 border border-[#C0392B]/30 text-white/80 text-sm px-4 py-2 rounded-full mb-6">
              {t('关于我们', 'About Us')}
            </span>
            <h1 className="text-white font-black text-5xl md:text-6xl mb-6">
              {t('西岸留学咨询', 'West Coast Consulting')}
            </h1>
            <p className="text-white/70 text-xl leading-relaxed">
              {t(
                '2014年成立于温哥华，十年专注为中国中小学生提供最真实、最安全的加拿大游学体验。',
                'Founded in Vancouver in 2014, we have spent a decade providing the most authentic and safe Canadian study tour experience for Chinese K-12 students.'
              )}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
                <Image src={IMAGES.about} alt="Our story" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D2818]/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4">
                    <div className="text-[#1B4332] font-black text-2xl">2014</div>
                    <div className="text-[#555] text-sm">{t('温哥华创立', 'Founded in Vancouver')}</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <span className="inline-block bg-[#1B4332]/10 text-[#1B4332] text-sm font-bold px-4 py-2 rounded-full mb-4">
                {t('我们的故事', 'Our Story')}
              </span>
              <h2 className="text-[#1A1A1A] font-black text-4xl mb-6">
                {t('从UBC校园走出的教育梦想', 'An Education Dream Born at UBC')}
              </h2>
              <div className="space-y-4 text-[#555] leading-relaxed">
                <p>
                  {t(
                    '2014年，毕业于UBC教育学院的李明珠（Jennie Yuan）在温哥华创立了西岸留学咨询。她亲眼目睹了太多中国学生参加"走马观花"式游学项目后的失望，决心创造一种真正有价值的教育体验。',
                    "In 2014, Jennie Yuan, a graduate of UBC's Faculty of Education, founded West Coast Consulting in Vancouver. After witnessing too many Chinese students return disappointed from superficial tour-style programs, she was determined to create a genuinely valuable educational experience."
                  )}
                </p>
                <p>
                  {t(
                    '十年来，我们坚持一个核心理念：让孩子走进真正的加拿大课堂，而不是站在校门外拍一张照片。我们与30多所温哥华本地学校建立了深度合作关系，已服务超过1,200名来自中国各地的学生。',
                    'For a decade, we have upheld one core principle: let children experience real Canadian classrooms, not just take photos at the school gate. We have built deep partnerships with 30+ local Vancouver schools and have served over 1,200 students from across China.'
                  )}
                </p>
                <p>
                  {t(
                    '98%的家长满意度不是我们的终点，而是我们持续前进的动力。每一个孩子的改变与成长，都是我们最珍贵的奖励。',
                    "Our 98% parent satisfaction rate is not our destination — it's our motivation to keep improving. Every child's growth and transformation is our most precious reward."
                  )}
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#0D2818]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-white font-black text-4xl">{t('我们的核心价值观', 'Our Core Values')}</h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-colors">
                  <div className="text-5xl mb-4">{v.icon}</div>
                  <h3 className="text-white font-bold text-lg mb-2">{t(v.title.zh, v.title.en)}</h3>
                  <p className="text-white/50 text-sm">{t(v.desc.zh, v.desc.en)}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-[#1A1A1A] font-black text-4xl md:text-5xl mb-4">
              {t('认识我们的团队', 'Meet Our Team')}
            </h2>
            <p className="text-[#555] text-xl">{t('专业、用心、在地——这是我们团队的三个关键词', 'Professional, Caring, Local — three words that define our team')}</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 text-center">
                  <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${member.avatarBg} flex items-center justify-center text-4xl mx-auto mb-5 shadow-lg`}>
                    {member.avatar}
                  </div>
                  <h3 className="text-[#1A1A1A] font-black text-lg mb-1">{t(member.name.zh, member.name.en)}</h3>
                  <div className="text-[#C0392B] text-sm font-semibold mb-4">{t(member.role.zh, member.role.en)}</div>
                  <p className="text-[#666] text-sm leading-relaxed">{t(member.bio.zh, member.bio.en)}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#C0392B] to-[#922b21] py-20 text-center">
        <AnimatedSection>
          <h2 className="text-white font-black text-4xl mb-4">{t('想了解更多？', 'Want to Learn More?')}</h2>
          <p className="text-white/80 text-xl mb-8">{t('与我们的专业顾问免费交流', 'Chat with our expert advisors for free')}</p>
          <Link href="/contact" className="inline-block px-10 py-4 bg-white text-[#C0392B] font-black rounded-xl hover:scale-105 transition-transform text-lg">
            {t('预约免费咨询', 'Book Free Consultation')}
          </Link>
        </AnimatedSection>
      </section>
    </div>
  )
}
