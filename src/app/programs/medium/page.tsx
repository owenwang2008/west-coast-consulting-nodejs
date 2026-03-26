'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLang } from '@/lib/LanguageContext'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { IMAGES } from '@/lib/images'

const weeklySchedule = [
  {
    week: { zh: '第1周', en: 'Week 1' },
    title: { zh: '适应与定向', en: 'Orientation & Settling In' },
    color: 'border-[#1B4332] bg-[#1B4332]/5',
    badgeColor: 'bg-[#1B4332] text-white',
    activities: [
      { zh: '抵达温哥华，接机入住寄宿家庭', en: 'Arrive in Vancouver, airport pickup and host family move-in' },
      { zh: '学校定向日：校园导览、认识师生、了解规则', en: 'School orientation day: campus tour, meet teachers and classmates, understand school rules' },
      { zh: '英语水平测试与个性化分班', en: 'English level assessment and personalized class placement' },
      { zh: '史丹利公园、温哥华市区欢迎游览', en: 'Welcome tour: Stanley Park and downtown Vancouver' },
      { zh: '家长微信群建立，每日更新开始', en: 'Parent WeChat group established, daily updates begin' },
    ],
  },
  {
    week: { zh: '第2-4周', en: 'Weeks 2–4' },
    title: { zh: '全日制课堂深浸', en: 'Full-Time School Enrollment' },
    color: 'border-[#C0392B] bg-[#C0392B]/5',
    badgeColor: 'bg-[#C0392B] text-white',
    activities: [
      { zh: '每日随堂上课（英语、数学、科学、艺术、体育）', en: 'Daily full-schedule classes: English, Math, Science, Arts, PE' },
      { zh: '与本地同学结成一对一学习伙伴（Buddy System）', en: 'One-on-one local student buddy system' },
      { zh: '每周英语写作与口语强化小班辅导', en: 'Weekly small-group English writing and speaking tutoring' },
      { zh: '维多利亚岛周末游（含BC博物馆、政府大楼）', en: 'Victoria Island weekend trip (BC Museum, Parliament Buildings)' },
      { zh: 'STEM研讨工作坊：机器人、编程、自然科学', en: 'STEM workshops: robotics, coding, natural sciences' },
      { zh: '每周家长视频进度汇报', en: 'Weekly video progress report for parents' },
    ],
  },
  {
    week: { zh: '第5-6周', en: 'Weeks 5–6' },
    title: { zh: '进阶项目与结营', en: 'Advanced Projects & Wrap-Up' },
    color: 'border-[#F0A500] bg-[#F0A500]/5',
    badgeColor: 'bg-[#F0A500] text-[#1A1A1A]',
    activities: [
      { zh: '跨学科综合项目展示（小组合作完成）', en: 'Cross-disciplinary group project presentation' },
      { zh: 'UBC与SFU大学校园深度参观', en: 'In-depth tours of UBC and SFU campuses' },
      { zh: '社区志愿服务体验（图书馆或食物银行）', en: 'Community volunteer experience (library or food bank)' },
      { zh: '学业总结报告单及教师评语', en: 'Comprehensive academic report with teacher comments' },
      { zh: '结营毕业典礼，颁发证书与纪念册', en: 'Graduation ceremony with certificate and memory booklet' },
      { zh: '与寄宿家庭道别，返回中国', en: 'Farewell to host family, return to China' },
    ],
  },
]

const included = [
  { zh: '寄宿家庭住宿（含早晚餐）', en: 'Homestay accommodation (breakfast & dinner included)' },
  { zh: '合作学校全程正式注册入学', en: 'Official enrollment at partner school for full duration' },
  { zh: '每周英语小班强化辅导（3小时/周）', en: 'Weekly small-group English tutoring (3 hrs/week)' },
  { zh: 'STEM工作坊及所有课外活动费用', en: 'STEM workshops and all extracurricular activity fees' },
  { zh: '维多利亚岛周末游（含渡轮、住宿、门票）', en: 'Victoria Island trip (ferry, accommodation, admission included)' },
  { zh: '接机+机场送行', en: 'Airport pickup & drop-off' },
  { zh: '全程双语助教及班主任支持', en: 'Full-time bilingual TA and homeroom teacher support' },
  { zh: '学生综合意外及医疗保险', en: 'Comprehensive student accident & medical insurance' },
  { zh: '详细学业报告单及教师评语', en: 'Detailed academic report with teacher comments' },
  { zh: '结营证书及毕业纪念册', en: 'Completion certificate and graduation memory booklet' },
  { zh: '每日家长微信更新及每周视频汇报', en: 'Daily WeChat updates & weekly video reports for parents' },
]

const excluded = [
  { zh: '国际往返机票', en: 'International round-trip airfare' },
  { zh: '学校午餐（可选购买学校午餐计划）', en: 'School lunches (optional school lunch plan available)' },
  { zh: '个人零花钱及购物费用', en: 'Personal spending money and shopping' },
  { zh: '签证及护照办理费用', en: 'Visa and passport application fees' },
  { zh: '第6周以外的延长住宿', en: 'Extended accommodation beyond Week 6' },
]

const faqs = [
  {
    q: { zh: '4周和6周哪个更合适？', en: 'Which is better — 4 weeks or 6 weeks?' },
    a: { zh: '4周适合希望体验完整学校生活、但时间有限的学生；6周版本包含进阶项目和大学校园参观，学业深度更强，更适合有明确升学想法的学生。我们建议结合孩子的学习目标和假期安排来决定。', en: 'The 4-week option suits students wanting full school immersion with limited time. The 6-week version adds advanced projects and university visits for greater academic depth — better for students with defined study abroad goals. We recommend deciding based on your child\'s objectives and holiday schedule.' },
  },
  {
    q: { zh: '全日制插班，孩子能跟上课程吗？', en: 'Can my child keep up with a full school schedule?' },
    a: { zh: '可以。我们会根据孩子的英语水平进行分班，并安排专属学习伙伴（Buddy）和每周辅导课。老师们也会对国际学生给予额外支持，重点在于参与和体验，而非评分压力。', en: 'Yes. We assess each child\'s English level for appropriate placement, and pair them with a local buddy plus weekly tutoring. Teachers provide extra support to international students. The focus is on participation and experience, not grade pressure.' },
  },
  {
    q: { zh: '维多利亚岛的安全如何保障？', en: 'How is safety ensured on the Victoria trip?' },
    a: { zh: '维多利亚行程由我们的全职双语工作人员全程带领，严格执行点名制度，入住我们预先检查过的家庭旅馆，紧急联系系统全程开启。', en: 'The Victoria trip is led by our full-time bilingual staff with strict roll-call protocols, pre-inspected family accommodation, and an always-on emergency contact system.' },
  },
  {
    q: { zh: '学业报告单是正式文件吗？', en: 'Is the academic report an official document?' },
    a: { zh: '是的。我们的合作学校会出具正式的英文学业报告单，包含出勤记录、各科目评语和综合评估，可作为孩子将来申请学校的参考资料。', en: 'Yes. Our partner schools issue an official English academic report including attendance records, subject-specific comments, and a comprehensive evaluation — which can be used as a reference in future school applications.' },
  },
  {
    q: { zh: '每批次有多少学生？', en: 'How many students per cohort?' },
    a: { zh: '每批次限额12-18名学生，确保每位孩子都能获得充分的个人关注。我们坚持小班制，不做大规模商业团体。', en: 'Each cohort is capped at 12-18 students to ensure every child receives individual attention. We maintain small groups and do not run large commercial tour groups.' },
  },
]

export default function MediumProgramPage() {
  const { t } = useLang()

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative bg-[#4a1010] py-24 overflow-hidden">
        <Image src={IMAGES.campus} alt="Campus" fill className="object-cover opacity-20" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <AnimatedSection>
            <span className="inline-block bg-[#C0392B] text-white text-sm font-bold px-4 py-2 rounded-full mb-6">
              🔥 {t('深度体验项目', 'Deep Immersion Program')}
            </span>
            <h1 className="text-white font-black text-5xl md:text-6xl mb-4">
              {t('枫叶深浸营', 'Maple Immersion Camp')}
            </h1>
            <p className="text-white/70 text-xl mb-8">
              {t('4-6周全日制课堂 · 深度融入加拿大真实校园生活', '4-6 Weeks Full-Time School · Real Canadian Campus Life Immersion')}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-white/10 border border-white/20 text-white px-5 py-2 rounded-full text-sm">
                ⏱ {t('4-6周', '4-6 Weeks')}
              </span>
              <span className="bg-white/10 border border-white/20 text-white px-5 py-2 rounded-full text-sm">
                👤 {t('10-16岁', 'Ages 10-16')}
              </span>
              <span className="bg-white/10 border border-white/20 text-white px-5 py-2 rounded-full text-sm">
                🗓 {t('全年开放', 'Year-Round')}
              </span>
              <span className="bg-[#F0A500]/20 border border-[#F0A500]/40 text-[#F0A500] px-5 py-2 rounded-full text-sm font-bold">
                💰 {t('¥35,000 起', 'From CAD 6,500')}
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
                { icon: '📅', label: { zh: '项目时长', en: 'Duration' }, value: { zh: '4-6周', en: '4-6 Weeks' } },
                { icon: '🎒', label: { zh: '适合年龄', en: 'Ages' }, value: { zh: '10–16岁', en: 'Ages 10–16' } },
                { icon: '🗓', label: { zh: '出发季节', en: 'Season' }, value: { zh: '全年皆可', en: 'Year-Round' } },
                { icon: '💰', label: { zh: '参考费用', en: 'Price' }, value: { zh: '¥35,000 起', en: 'From CAD 6,500' } },
              ].map((item, i) => (
                <div key={i} className="bg-[#FAF7F2] rounded-2xl p-6 text-center">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <div className="text-[#888] text-xs mb-1">{t(item.label.zh, item.label.en)}</div>
                  <div className="text-[#C0392B] font-black text-lg">{t(item.value.zh, item.value.en)}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Weekly Schedule */}
      <section className="bg-[#FAF7F2] py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-[#1A1A1A] font-black text-4xl mb-3">
              {t('周次行程安排', 'Week-by-Week Schedule')}
            </h2>
            <p className="text-[#555] text-lg">
              {t('循序渐进的课程设计，让孩子逐步从适应到深度融入', 'Progressive curriculum design: from orientation to deep immersion, step by step')}
            </p>
          </AnimatedSection>

          <div className="space-y-8">
            {weeklySchedule.map((week, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className={`bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border-l-4 ${week.color}`}>
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <span className={`px-4 py-2 rounded-full font-black text-sm ${week.badgeColor}`}>
                        {t(week.week.zh, week.week.en)}
                      </span>
                      <h3 className="text-[#1A1A1A] font-black text-xl">
                        {t(week.title.zh, week.title.en)}
                      </h3>
                    </div>
                    <ul className="grid md:grid-cols-2 gap-3">
                      {week.activities.map((activity, ai) => (
                        <li key={ai} className="flex items-start gap-3 text-[#444]">
                          <span className="w-5 h-5 rounded-full bg-[#1B4332] flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5">✓</span>
                          <span className="text-sm leading-relaxed">{t(activity.zh, activity.en)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Highlight Features */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-[#1A1A1A] font-black text-4xl mb-3">
              {t('项目亮点', 'Program Highlights')}
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🏫',
                title: { zh: '全日制真实课堂', en: 'Full-Time Real Classroom' },
                desc: { zh: '不是参观，而是真正坐进教室，与本地同学一起上课、互动、合作完成项目。', en: 'Not a visit — your child actually sits in class alongside local students, interacting and collaborating on projects.' },
              },
              {
                icon: '🌊',
                title: { zh: '维多利亚岛周末游', en: 'Victoria Island Weekend' },
                desc: { zh: '搭乘BC渡轮前往维多利亚，参观省立博物馆、政府大楼、布查特花园，感受不一样的英属哥伦比亚。', en: 'Ferry to Victoria to visit the Royal BC Museum, Parliament Buildings, and Butchart Gardens — a different side of British Columbia.' },
              },
              {
                icon: '🔬',
                title: { zh: 'STEM工作坊', en: 'STEM Workshops' },
                desc: { zh: '专业讲师带领的机器人编程、3D打印、自然科学等系列工作坊，激发孩子的科技探索兴趣。', en: 'Robotics programming, 3D printing, and natural science workshops led by expert instructors to spark your child\'s curiosity in STEM.' },
              },
            ].map((feature, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="bg-[#FAF7F2] rounded-2xl p-8 text-center hover:shadow-md transition-shadow h-full">
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-[#1A1A1A] font-black text-lg mb-3">
                    {t(feature.title.zh, feature.title.en)}
                  </h3>
                  <p className="text-[#666] text-sm leading-relaxed">
                    {t(feature.desc.zh, feature.desc.en)}
                  </p>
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
              {t('费用说明', "What's Covered")}
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-10">
            <AnimatedSection direction="left">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                <h3 className="text-white font-black text-2xl mb-6">
                  ✅ {t('费用包含', "What's Included")}
                </h3>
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
                <h3 className="text-white font-black text-2xl mb-6">
                  ❌ {t('费用不含', 'Not Included')}
                </h3>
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
                  <h3 className="text-[#C0392B] font-bold text-lg mb-3">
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
            {t('开启深度加拿大体验', 'Start the Deep Canada Experience')}
          </h2>
          <p className="text-white/80 text-lg mb-8">
            {t('全年名额有限，请提前3个月预约咨询', 'Year-round spots are limited — book a consultation 3 months in advance')}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="px-10 py-4 bg-white text-[#C0392B] font-black rounded-xl hover:scale-105 transition-transform text-lg"
            >
              {t('立即预约咨询', 'Book a Consultation')}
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
