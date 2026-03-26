'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLang } from '@/lib/LanguageContext'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { IMAGES } from '@/lib/images'

const phases = [
  {
    phase: { zh: '阶段一', en: 'Phase 1' },
    duration: { zh: '第1-2周', en: 'Weeks 1–2' },
    title: { zh: '定向与深度适应', en: 'Orientation & Deep Adaptation' },
    color: 'border-[#2d2d8f]',
    badgeColor: 'bg-[#2d2d8f] text-white',
    icon: '🧭',
    activities: [
      { zh: '抵达温哥华，入住寄宿家庭，适应生活节奏', en: 'Arrive in Vancouver, settle into host family, adapt to daily rhythms' },
      { zh: '全面英语水平评估与课程对接测试', en: 'Comprehensive English assessment and curriculum placement testing' },
      { zh: '学校定向周：认识学校、老师、同学及校规', en: 'School orientation week: meet teachers, classmates, and learn school rules' },
      { zh: '温哥华城市文化导览（史丹利公园、煤气镇、海港）', en: 'Vancouver city cultural tour (Stanley Park, Gastown, waterfront)' },
      { zh: '个人学习计划（ILP）制定与家长确认', en: 'Individual Learning Plan (ILP) development and parent confirmation' },
      { zh: '紧急联系系统激活，家长微信群建立', en: 'Emergency contact system activated, parent WeChat group established' },
    ],
  },
  {
    phase: { zh: '阶段二', en: 'Phase 2' },
    duration: { zh: '第3-14周', en: 'Weeks 3–14' },
    title: { zh: '完整学期正式就读', en: 'Full Semester Enrollment' },
    color: 'border-[#1B4332]',
    badgeColor: 'bg-[#1B4332] text-white',
    icon: '🏫',
    activities: [
      { zh: '全日制正式注册就读合作学校（BC省公立课程）', en: 'Full-time official enrollment at partner school (BC provincial curriculum)' },
      { zh: '每日完整课表：英语、数学、科学、社会、艺术、体育', en: 'Full daily schedule: English, Math, Science, Social Studies, Arts, PE' },
      { zh: '参加学校正式期中与期末考试', en: 'Participate in official mid-term and final school exams' },
      { zh: '学校社团与课外活动参与（音乐、戏剧、体育等）', en: 'School clubs and extracurricular activities (music, drama, sports, etc.)' },
      { zh: 'STEM高级工作坊系列（每月2次）', en: 'Advanced STEM workshop series (twice monthly)' },
      { zh: '维多利亚岛周末深度游（含历史与政治文化讲解）', en: 'Victoria Island weekend deep tour (history and political culture included)' },
      { zh: '滑雪体验（惠斯勒/赛普里斯）或夏季徒步', en: 'Ski experience (Whistler/Cypress) or summer hiking based on season' },
      { zh: '每月家长视频进度汇报与学业分析', en: 'Monthly parent video progress report and academic analysis' },
    ],
  },
  {
    phase: { zh: '阶段三', en: 'Phase 3' },
    duration: { zh: '第11-16周', en: 'Weeks 11–16' },
    title: { zh: '大学升学规划', en: 'College Planning Phase' },
    color: 'border-[#F0A500]',
    badgeColor: 'bg-[#F0A500] text-[#1A1A1A]',
    icon: '🎓',
    activities: [
      { zh: 'UBC、SFU、维多利亚大学深度校园参观', en: 'In-depth campus tours: UBC, SFU, University of Victoria' },
      { zh: '大学招生官一对一见面会（预约制）', en: 'One-on-one university admissions officer meetings (by appointment)' },
      { zh: '个性化升学规划报告（IECA认证顾问出具）', en: 'Personalized college planning report (issued by IECA-certified counselor)' },
      { zh: '大学申请文书写作专题工作坊', en: 'University application essay writing workshop' },
      { zh: '学术优势与兴趣方向深度评估', en: 'In-depth assessment of academic strengths and interest areas' },
      { zh: '北美顶尖大学申请策略与时间线规划', en: 'Application strategy and timeline planning for top North American universities' },
    ],
  },
  {
    phase: { zh: '阶段四', en: 'Phase 4' },
    duration: { zh: '第17-18周', en: 'Weeks 17–18' },
    title: { zh: '总结与荣誉毕业', en: 'Wrap-Up & Honors Graduation' },
    color: 'border-[#C0392B]',
    badgeColor: 'bg-[#C0392B] text-white',
    icon: '🏆',
    activities: [
      { zh: '官方成绩单申请与密封处理（可直接用于申请）', en: 'Official transcript sealed for direct use in future applications' },
      { zh: '社区服务时数证明文件出具', en: 'Community service hours certificate issued' },
      { zh: '个人成长反思演讲（英语/中文均可）', en: 'Personal growth reflection presentation (English or Chinese)' },
      { zh: '荣誉毕业典礼，颁发证书与荣誉奖状', en: 'Honors graduation ceremony with certificate and academic honors' },
      { zh: '留学档案袋建立（成绩、证书、推荐信等）', en: 'Study abroad portfolio compiled (transcripts, certificates, references)' },
      { zh: '与寄宿家庭及同学道别，返回中国', en: 'Farewell to host family and classmates, return to China' },
    ],
  },
]

const collegePlanningServices = [
  {
    icon: '📋',
    title: { zh: '个性化升学报告', en: 'Personalized College Report' },
    desc: { zh: '由IECA认证顾问根据孩子的成绩、兴趣、特长出具专属报告，明确推荐适合的北美大学名单及申请策略。', en: 'An IECA-certified counselor prepares a bespoke report based on your child\'s grades, interests, and strengths, with a recommended university list and tailored application strategy.' },
  },
  {
    icon: '🤝',
    title: { zh: '招生官见面会', en: 'Admissions Officer Meetings' },
    desc: { zh: '安排学生与UBC、SFU等大学招生官一对一会面，了解申请评审标准，提前建立良好印象。', en: 'We arrange one-on-one meetings with admissions officers from UBC, SFU, and other universities — learn evaluation criteria and make a strong early impression.' },
  },
  {
    icon: '✍️',
    title: { zh: '文书写作工作坊', en: 'Essay Writing Workshop' },
    desc: { zh: '专业写作老师手把手指导英文申请文书，从选题到结构到语言，帮助孩子打造有说服力的个人故事。', en: 'Professional writing coaches guide your child step-by-step through English application essays — from topic selection to structure to language — to craft a compelling personal narrative.' },
  },
  {
    icon: '🗓',
    title: { zh: '申请时间线规划', en: 'Application Timeline Planning' },
    desc: { zh: '为每位学生制定详细的大学申请时间线（高中全程），包括标化考试准备、课外活动规划、推荐信策略等。', en: 'A detailed university application timeline is created for each student spanning their full high school years, covering standardized test prep, extracurricular planning, and reference letter strategy.' },
  },
]

const included = [
  { zh: '寄宿家庭住宿（含早晚餐，全学期）', en: 'Homestay accommodation (breakfast & dinner, full semester)' },
  { zh: 'BC省公立学校正式注册及全学期学费', en: 'Official BC public school enrollment and full semester tuition' },
  { zh: '官方密封成绩单（可直接用于大学申请）', en: 'Official sealed academic transcript (ready for university applications)' },
  { zh: 'IECA认证顾问个性化升学规划报告', en: 'Personalized college planning report by IECA-certified counselor' },
  { zh: '大学招生官一对一见面会安排', en: 'One-on-one university admissions officer meeting arrangements' },
  { zh: '大学申请文书写作工作坊（3次）', en: 'University application essay writing workshops (3 sessions)' },
  { zh: '维多利亚岛深度游及惠斯勒滑雪/徒步体验', en: 'Victoria Island tour and Whistler ski/hiking experience' },
  { zh: 'STEM高级工作坊系列（每月2次）', en: 'Advanced STEM workshop series (twice monthly)' },
  { zh: '社区服务时数安排及证明文件', en: 'Community service placement and certificate documentation' },
  { zh: '接机+机场送行', en: 'Airport pickup & drop-off' },
  { zh: '全程专属学术顾问（1对1跟进）', en: 'Full-time dedicated academic advisor (1-on-1 follow-up)' },
  { zh: '综合学生意外及医疗保险', en: 'Comprehensive student accident & medical insurance' },
  { zh: '荣誉毕业证书及留学档案袋', en: 'Honors graduation certificate and study abroad portfolio' },
  { zh: '月度家长视频汇报及学业分析报告', en: 'Monthly parent video reports and academic analysis' },
]

const excluded = [
  { zh: '国际往返机票', en: 'International round-trip airfare' },
  { zh: '学校午餐（可选购买学校午餐计划）', en: 'School lunches (optional school lunch plan available)' },
  { zh: '个人零花钱及课外购物', en: 'Personal spending money and extracurricular shopping' },
  { zh: '签证及护照办理费用', en: 'Visa and passport application fees' },
  { zh: '标化考试报名费（IELTS/SAT等）', en: 'Standardized test registration fees (IELTS/SAT, etc.)' },
]

const faqs = [
  {
    q: { zh: '官方成绩单真的可以用于大学申请吗？', en: 'Can the official transcript really be used for university applications?' },
    a: { zh: '是的。我们与BC省认可的正规公立学校合作，出具的成绩单具备完整的学校抬头和教务章，北美各大学的招生系统均认可。学生返回中国后，可将成绩单纳入申请材料。', en: 'Yes. We partner with recognized BC provincial public schools. The transcripts carry the school letterhead and official seal, and are recognized by North American university admissions systems. Students can include them in their application packages after returning to China.' },
  },
  {
    q: { zh: '招生官见面会是怎么安排的？', en: 'How are the admissions officer meetings arranged?' },
    a: { zh: '我们与UBC、SFU、维多利亚大学等建立了长期关系，每学期安排小组见面会（每组3-5名学生）以及1-2次个人预约机会。见面前，顾问会帮助学生准备问题清单和自我介绍。', en: 'We have long-standing relationships with UBC, SFU, and the University of Victoria, arranging group meetings (3-5 students) plus 1-2 individual appointment opportunities each semester. Our counselors help students prepare question lists and self-introductions beforehand.' },
  },
  {
    q: { zh: '4-5个月，孩子的心理适应怎么保障？', en: 'How do you support the child psychologically over 4-5 months?' },
    a: { zh: '每位学者营学生都配备专属学术顾问，每周一次面谈，及时发现和疏导学习、生活和情绪上的压力。寄宿家庭也经过专项培训，了解如何支持长期住宿的国际学生。学生如有需要，也可申请学校的心理辅导服务。', en: 'Each Scholar Program student has a dedicated academic advisor for weekly one-on-one check-ins to identify and address academic, personal, and emotional stress early. Host families receive specialized training on supporting long-term international students. School counseling services are also available on request.' },
  },
  {
    q: { zh: '孩子需要什么英语水平才能参加？', en: 'What English level is required?' },
    a: { zh: '建议具备中等英语水平（约相当于初中毕业水准），能够基本理解课堂教学。我们会在入营前进行评估，并在整个学期提供持续的语言支持。部分学生从零基础开始，经过一学期也取得了显著进步。', en: 'A mid-level English foundation is recommended (roughly equivalent to junior high school completion) to understand classroom instruction. We assess each student before arrival and provide ongoing language support throughout the semester. Some students start with limited English and achieve significant progress over the term.' },
  },
  {
    q: { zh: '寄宿家庭能坚持整个学期吗？', en: 'Will the host family stay the same throughout the semester?' },
    a: { zh: '我们尽一切努力为学者营学生保持整个学期的同一寄宿家庭，以建立稳定的依附感。极个别情况（如家庭紧急情况）需要更换，我们会提前充分沟通并确保平稳过渡。', en: 'We make every effort to keep Scholar Program students with the same host family for the entire semester to build a stable sense of belonging. In rare cases (e.g., family emergencies) where a change is needed, we communicate in advance and ensure a smooth transition.' },
  },
]

export default function LongProgramPage() {
  const { t } = useLang()

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-28 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0a0a2e 0%, #1a1a4e 40%, #2d2d8f 70%, #1B4332 100%)' }}>
        <Image src={IMAGES.graduationCeremony} alt="Graduation" fill className="object-cover opacity-10" />
        {/* Decorative radial glow */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 60% 40%, rgba(240,165,0,0.12) 0%, transparent 60%)' }} />
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <AnimatedSection>
            <span className="inline-block bg-[#F0A500]/20 border border-[#F0A500]/50 text-[#F0A500] text-sm font-bold px-5 py-2 rounded-full mb-6">
              👑 {t('精英学者项目', 'Elite Scholar Program')}
            </span>
            <h1 className="text-white font-black text-5xl md:text-7xl mb-5 leading-tight">
              {t('枫叶学者营', 'Maple Scholar Program')}
            </h1>
            <p className="text-white/70 text-xl mb-3">
              {t('完整学期 · 官方成绩单 · 精英升学规划', 'Full Semester · Official Transcript · Elite College Planning')}
            </p>
            <p className="text-white/50 text-base mb-10 max-w-2xl mx-auto">
              {t(
                '为有海外升学规划的中学生量身打造，在加拿大完成一个完整学期学习，同时获得权威的大学升学指导',
                'Designed for secondary school students with overseas university plans — complete a full Canadian semester while receiving authoritative college planning guidance'
              )}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-white/10 border border-white/20 text-white px-5 py-2.5 rounded-full text-sm">
                ⏱ {t('4-5个月', '4-5 Months')}
              </span>
              <span className="bg-white/10 border border-white/20 text-white px-5 py-2.5 rounded-full text-sm">
                👤 {t('12-18岁', 'Ages 12-18')}
              </span>
              <span className="bg-white/10 border border-white/20 text-white px-5 py-2.5 rounded-full text-sm">
                🎓 {t('官方成绩单', 'Official Transcript')}
              </span>
              <span className="bg-[#F0A500]/20 border border-[#F0A500]/50 text-[#F0A500] px-5 py-2.5 rounded-full text-sm font-bold">
                💰 {t('¥80,000 起', 'From CAD 15,000')}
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
                { icon: '📅', label: { zh: '项目时长', en: 'Duration' }, value: { zh: '4-5个月', en: '4-5 Months' } },
                { icon: '🎒', label: { zh: '适合年龄', en: 'Ages' }, value: { zh: '12–18岁', en: 'Ages 12–18' } },
                { icon: '🗓', label: { zh: '入学时间', en: 'Start Time' }, value: { zh: '9月 / 1月', en: 'Sept / Jan' } },
                { icon: '💰', label: { zh: '参考费用', en: 'Price' }, value: { zh: '¥80,000 起', en: 'From CAD 15,000' } },
              ].map((item, i) => (
                <div key={i} className="bg-[#FAF7F2] rounded-2xl p-6 text-center">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <div className="text-[#888] text-xs mb-1">{t(item.label.zh, item.label.en)}</div>
                  <div className="text-[#2d2d8f] font-black text-lg">{t(item.value.zh, item.value.en)}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Phases */}
      <section className="bg-[#FAF7F2] py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-14">
            <h2 className="text-[#1A1A1A] font-black text-4xl mb-3">
              {t('四大阶段，全程规划', 'Four Phases, Complete Planning')}
            </h2>
            <p className="text-[#555] text-lg">
              {t('从适应定向到荣誉毕业，每个阶段都有明确目标和专业支持', 'From orientation to honors graduation — every phase has clear goals and professional support')}
            </p>
          </AnimatedSection>

          <div className="space-y-8">
            {phases.map((phase, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className={`bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border-l-4 ${phase.color}`}>
                  <div className="p-8">
                    <div className="flex flex-wrap items-center gap-4 mb-6">
                      <span className="text-4xl">{phase.icon}</span>
                      <span className={`px-4 py-2 rounded-full font-black text-sm ${phase.badgeColor}`}>
                        {t(phase.phase.zh, phase.phase.en)}
                      </span>
                      <span className="text-[#888] text-sm font-semibold">
                        {t(phase.duration.zh, phase.duration.en)}
                      </span>
                      <h3 className="text-[#1A1A1A] font-black text-xl ml-auto md:ml-0">
                        {t(phase.title.zh, phase.title.en)}
                      </h3>
                    </div>
                    <ul className="grid md:grid-cols-2 gap-3">
                      {phase.activities.map((activity, ai) => (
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

      {/* College Planning Services */}
      <section className="py-24" style={{ background: 'linear-gradient(135deg, #0a0a2e 0%, #1a1a4e 100%)' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-14">
            <span className="inline-block bg-[#F0A500]/20 border border-[#F0A500]/40 text-[#F0A500] text-sm font-bold px-4 py-2 rounded-full mb-4">
              🎓 {t('专项服务', 'Specialist Services')}
            </span>
            <h2 className="text-white font-black text-4xl mb-3">
              {t('精英升学规划服务', 'Elite College Planning Services')}
            </h2>
            <p className="text-white/60 text-lg">
              {t('不只是游学——我们为孩子的大学申请之路铺路', "More than a study tour — we pave the road to your child's university application")}
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {collegePlanningServices.map((service, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors h-full">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-white font-black text-lg mb-3">
                    {t(service.title.zh, service.title.en)}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {t(service.desc.zh, service.desc.en)}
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

                {/* Note */}
                <div className="mt-8 bg-[#F0A500]/10 border border-[#F0A500]/20 rounded-xl p-4">
                  <p className="text-[#F0A500] text-sm font-semibold mb-1">
                    💡 {t('温馨提示', 'Please Note')}
                  </p>
                  <p className="text-white/50 text-xs leading-relaxed">
                    {t(
                      '签证申请我们全程提供材料支持，建议在出发前5-6个月开始准备。我们的顾问会为您详细解答签证要求。',
                      'We provide full documentation support for visa applications. We recommend starting preparation 5-6 months before departure. Our advisors will walk you through all visa requirements.'
                    )}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-[#FAF7F2] py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-[#1A1A1A] font-black text-4xl mb-3">
              {t('学员心声', 'Student Voice')}
            </h2>
          </AnimatedSection>

          <AnimatedSection>
            <div className="bg-white rounded-3xl p-10 shadow-lg relative overflow-hidden">
              {/* Decorative quote mark */}
              <div className="absolute top-6 left-8 text-8xl text-[#1B4332]/10 font-black leading-none select-none">&ldquo;</div>
              <div className="relative z-10">
                <p className="text-[#333] text-lg leading-relaxed mb-8 italic">
                  {t(
                    '参加枫叶学者营之前，我对留学申请完全没有概念。四个月里，我不只是上课、考试，还真正走进了UBC的招生办，跟招生官聊了我的学习目标。顾问帮我写出了人生第一篇英文申请文书。回国后，我用这段经历成功申请到了UBC本科。这不是旅行，是真正改变我人生轨迹的经历。',
                    "Before Maple Scholar Program, I had no idea what studying abroad actually involved. Over four months, I didn't just attend classes and take exams — I walked into UBC's admissions office and talked to a real admissions officer about my goals. Our advisor helped me write my very first English application essay. After returning to China, I used this experience to successfully gain admission to UBC as an undergraduate. This wasn't a trip. It genuinely changed the trajectory of my life."
                  )}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#2d2d8f] to-[#1B4332] flex items-center justify-center text-white font-black text-xl">
                    陈
                  </div>
                  <div>
                    <div className="text-[#1A1A1A] font-black">
                      {t('陈同学', 'Chen (Student)')}
                    </div>
                    <div className="text-[#888] text-sm">
                      {t('2022年枫叶学者营 · 现就读UBC理学院', '2022 Maple Scholar Program · Currently at UBC Faculty of Science')}
                    </div>
                    <div className="flex gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-[#F0A500] text-sm">★</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24">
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
                <div className="bg-[#FAF7F2] rounded-2xl p-6 hover:shadow-md transition-shadow">
                  <h3 className="text-[#2d2d8f] font-bold text-lg mb-3">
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
      <section className="py-24 text-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1a4e 0%, #2d2d8f 50%, #1B4332 100%)' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(240,165,0,0.15) 0%, transparent 65%)' }} />
        <AnimatedSection className="relative z-10">
          <span className="inline-block bg-[#F0A500]/20 border border-[#F0A500]/40 text-[#F0A500] text-sm font-bold px-4 py-2 rounded-full mb-6">
            👑 {t('精英项目', 'Elite Program')}
          </span>
          <h2 className="text-white font-black text-4xl md:text-5xl mb-4">
            {t('为孩子的未来提前布局', "Plan Ahead for Your Child's Future")}
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
            {t(
              '每学期名额仅限8-10人，保证顾问质量与资源投入。请至少提前6个月联系我们。',
              'Enrollment is limited to 8-10 students per semester to ensure advisor quality and resource commitment. Please contact us at least 6 months in advance.'
            )}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="px-12 py-5 bg-[#F0A500] text-[#1A1A1A] font-black rounded-xl hover:scale-105 transition-transform text-lg shadow-lg"
            >
              {t('预约精英咨询', 'Book Elite Consultation')}
            </Link>
            <Link
              href="/programs"
              className="px-12 py-5 border-2 border-white/40 text-white font-bold rounded-xl hover:bg-white/10 transition-all text-lg"
            >
              {t('查看其他项目', 'View Other Programs')}
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  )
}
