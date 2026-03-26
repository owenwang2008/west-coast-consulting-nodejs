'use client'

export type Lang = 'zh' | 'en'

export interface BiText {
  zh: string
  en: string
}

export const t = {
  nav: {
    home: { zh: '首页', en: 'Home' },
    about: { zh: '关于我们', en: 'About' },
    programs: { zh: '游学项目', en: 'Programs' },
    homestay: { zh: '寄宿家庭', en: 'Homestay' },
    activities: { zh: '活动旅行', en: 'Activities' },
    gallery: { zh: '精彩瞬间', en: 'Gallery' },
    faq: { zh: '常见问题', en: 'FAQ' },
    contact: { zh: '联系我们', en: 'Contact' },
    enquire: { zh: '立即咨询', en: 'Enquire Now' },
    langZh: { zh: '中文', en: '中文' },
    langEn: { zh: 'English', en: 'English' },
  },
  hero: {
    title1: { zh: '让孩子走进', en: 'Real Canadian' },
    title2: { zh: '真正的加拿大课堂', en: 'School Experience' },
    subtitle: { zh: '温哥华本地团队 · 正式插班上课 · 精选寄宿家庭 · 全程中文支持', en: 'Local Vancouver Team · Authentic Classrooms · Vetted Homestays · Full Bilingual Support' },
    cta1: { zh: '探索项目', en: 'Explore Programs' },
    cta2: { zh: '免费咨询', en: 'Free Consultation' },
    badge1: { zh: '正式课堂体验', en: 'Real Classrooms' },
    badge2: { zh: '精选寄宿家庭', en: 'Vetted Homestay' },
    badge3: { zh: '安全全程保障', en: '24/7 Safety' },
    statsStudents: { zh: '1,200+', en: '1,200+' },
    statsStudentsLabel: { zh: '服务学员', en: 'Students Served' },
    statsYears: { zh: '10+', en: '10+' },
    statsYearsLabel: { zh: '年专业经验', en: 'Years Experience' },
    statsSatisfaction: { zh: '98%', en: '98%' },
    statsSatisfactionLabel: { zh: '家长满意度', en: 'Parent Satisfaction' },
  },
  features: {
    title: { zh: '为什么选择西岸游学', en: 'Why Choose West Coast' },
    items: [
      {
        icon: '🎓',
        title: { zh: '真实课堂插班', en: 'Authentic Classrooms' },
        desc: { zh: '在合作学校正式插班上课，非旅游式参观，体验真实加拿大教育', en: 'Officially enrolled in partner schools, not tourist visits — real Canadian education' },
      },
      {
        icon: '🏡',
        title: { zh: '精选寄宿家庭', en: 'Curated Homestays' },
        desc: { zh: '严格背景审查，定期家访，80+固定合作家庭，全中文沟通', en: '80+ vetted families with background checks, regular inspections, bilingual support' },
      },
      {
        icon: '🛡️',
        title: { zh: '全程安全保障', en: 'Full Safety Coverage' },
        desc: { zh: '24/7双语紧急热线，学生医疗保险，每日安全打卡，家长实时推送', en: '24/7 bilingual emergency line, medical insurance, daily check-ins, parent updates' },
      },
      {
        icon: '🌿',
        title: { zh: '温哥华本地团队', en: 'Local Vancouver Team' },
        desc: { zh: '创始人毕业于UBC，10年以上在地经验，双语双文化专业团队', en: 'Founder graduated from UBC, 10+ years local expertise, bicultural professional team' },
      },
    ],
  },
  programs: {
    sectionTitle: { zh: '三大游学项目', en: 'Three Program Tiers' },
    sectionSubtitle: { zh: '从初次体验到精英深造，适合每个成长阶段', en: 'From first experience to elite development, for every stage of growth' },
    viewDetails: { zh: '查看详情', en: 'View Details' },
    enroll: { zh: '立即报名', en: 'Enroll Now' },
    short: {
      badge: { zh: '⭐ 最受欢迎', en: '⭐ Most Popular' },
      name: { zh: '枫叶启航营', en: 'Maple Explorer Camp' },
      duration: { zh: '14天', en: '14 Days' },
      age: { zh: '8-15岁', en: 'Ages 8-15' },
      season: { zh: '暑期/寒期', en: 'Summer/Winter' },
      price: { zh: '¥19,800', en: 'CAD 3,800' },
      features: [
        { zh: '2-3所学校课堂插班体验', en: '2-3 school classroom experiences' },
        { zh: 'UBC/SFU 大学校园参观', en: 'UBC/SFU university campus tours' },
        { zh: '每日2小时英语强化', en: '2hrs daily English immersion' },
        { zh: '寄宿家庭14晚', en: '14 nights with host family' },
        { zh: '惠斯勒/卡皮拉诺一日游', en: 'Whistler/Capilano day trip' },
        { zh: '结营证书颁发', en: 'Completion certificate' },
      ],
    },
    medium: {
      badge: { zh: '🔥 深度体验', en: '🔥 Deep Immersion' },
      name: { zh: '枫叶深浸营', en: 'Maple Immersion Camp' },
      duration: { zh: '4-6周', en: '4-6 Weeks' },
      age: { zh: '10-16岁', en: 'Ages 10-16' },
      season: { zh: '全年', en: 'Year-round' },
      price: { zh: '¥35,000', en: 'CAD 6,500' },
      features: [
        { zh: '合作学校全程正式插班', en: 'Full enrollment in partner school' },
        { zh: '3所以上校园参观', en: '3+ campus tours' },
        { zh: '英语学业辅导', en: 'Academic tutoring support' },
        { zh: '寄宿家庭全程', en: 'Full-duration homestay' },
        { zh: '维多利亚岛周末游', en: 'Victoria Island weekend trip' },
        { zh: 'STEM研讨工作坊', en: 'STEM workshops & seminars' },
        { zh: '详细学业报告单', en: 'Detailed academic report' },
      ],
    },
    long: {
      badge: { zh: '👑 精英赛道', en: '👑 Elite Track' },
      name: { zh: '枫叶学者营', en: 'Maple Scholar Program' },
      duration: { zh: '4-5个月', en: '4-5 Months' },
      age: { zh: '12-18岁', en: 'Ages 12-18' },
      season: { zh: '学期制', en: 'Semester' },
      price: { zh: '¥80,000', en: 'CAD 15,000' },
      features: [
        { zh: '完整加拿大学期 + 官方成绩单', en: 'Full semester + official transcript' },
        { zh: '寄宿家庭全程', en: 'Full-duration homestay' },
        { zh: '个性化升学规划咨询', en: 'Personalized college planning' },
        { zh: '大学招生官见面会', en: 'University admissions meetings' },
        { zh: '社区服务志愿时数', en: 'Community service hours' },
        { zh: '期末家长报告', en: 'End-of-term parent report' },
      ],
    },
  },
  activities: {
    sectionTitle: { zh: '精彩活动 & 旅行', en: 'Activities & Excursions' },
    sectionSubtitle: { zh: '课堂之外，体验最真实的加拿大', en: 'Beyond the classroom, experience the real Canada' },
    items: [
      {
        title: { zh: '🎿 惠斯勒滑雪 / 夏季冒险', en: '🎿 Whistler Adventure' },
        desc: { zh: '世界级滑雪胜地，夏季徒步皮划艇', en: "World-class skiing, summer hiking & kayaking" },
      },
      {
        title: { zh: '🌸 维多利亚岛一日游', en: '🌸 Victoria Island Day Trip' },
        desc: { zh: '布查特花园，英式建筑，历史小城', en: 'Butchart Gardens, British architecture, historic town' },
      },
      {
        title: { zh: '🎓 UBC / SFU 校园参观', en: '🎓 UBC / SFU Campus Tours' },
        desc: { zh: '一流大学校园参观，感受大学氛围', en: 'Top university campus tours, feel the academic atmosphere' },
      },
      {
        title: { zh: '🌲 卡皮拉诺吊桥', en: '🌲 Capilano Suspension Bridge' },
        desc: { zh: '温哥华标志性景点，百年历史吊桥', en: "Vancouver's iconic century-old suspension bridge" },
      },
      {
        title: { zh: '🏖️ 史丹利公园 & 海滩', en: '🏖️ Stanley Park & Beaches' },
        desc: { zh: '城市中的自然绿洲，单车骑行海岸线', en: 'Urban nature oasis, coastal cycling & beaches' },
      },
      {
        title: { zh: '🔬 文化交流研讨会', en: '🔬 Cultural Exchange Workshops' },
        desc: { zh: 'STEM科技展示，艺术工作坊，环境保护', en: 'STEM demos, art workshops, environmental education' },
      },
    ],
  },
  stats: {
    students: { zh: '1,200+', en: '1,200+' },
    studentsLabel: { zh: '服务学员', en: 'Students Served' },
    years: { zh: '10+', en: '10+' },
    yearsLabel: { zh: '年专业经验', en: 'Years of Expertise' },
    schools: { zh: '30+', en: '30+' },
    schoolsLabel: { zh: '合作学校与机构', en: 'Partner Schools' },
    satisfaction: { zh: '98%', en: '98%' },
    satisfactionLabel: { zh: '家长满意度', en: 'Parent Satisfaction' },
  },
  testimonials: {
    sectionTitle: { zh: '家长 & 学员说', en: 'What Parents & Students Say' },
    items: [
      {
        name: { zh: '李女士 · 北京', en: 'Ms. Li · Beijing' },
        program: { zh: '枫叶启航营 2023', en: 'Maple Explorer Camp 2023' },
        text: { zh: '女儿回来后英语进步明显，最重要的是自信心提升了很多。寄宿家庭非常温暖，每天都有中文客服更新消息，让我们家长完全放心。', en: "My daughter's English improved noticeably, but more importantly her confidence grew tremendously. The host family was so warm, and daily bilingual updates put us completely at ease." },
      },
      {
        name: { zh: '张先生 · 上海', en: 'Mr. Zhang · Shanghai' },
        program: { zh: '枫叶深浸营 2023', en: 'Maple Immersion Camp 2023' },
        text: { zh: '儿子真正在加拿大学校上课，感受到了和国内完全不同的课堂氛围。他开始喜欢上学了！团队非常专业，行程安排也很合理。', en: 'My son actually attended a real Canadian school and experienced a completely different classroom culture. He fell in love with learning! The team was incredibly professional.' },
      },
      {
        name: { zh: '陈同学 · 广州 → 现就读UBC', en: 'Chen · Guangzhou → Now at UBC' },
        program: { zh: '枫叶学者营 2022', en: 'Maple Scholar Program 2022' },
        text: { zh: '完整的一学期让我真正融入了加拿大生活，改变了我的世界观。升学咨询帮我制定了完整的申请策略，现在已经在UBC就读了！', en: "A full semester truly immersed me in Canadian life and changed my worldview. The college planning advice helped me craft the perfect application strategy — now I'm at UBC!" },
      },
    ],
  },
  cta: {
    title: { zh: '准备好开启孩子的加拿大之旅了吗？', en: "Ready to Start Your Child's Canadian Journey?" },
    subtitle: { zh: '立即预约免费咨询，我们的专业顾问为您量身定制方案', en: 'Book a free consultation — our expert advisors will create a personalized plan for your child' },
    primary: { zh: '预约免费咨询', en: 'Book Free Consultation' },
    secondary: { zh: '查看所有项目', en: 'View All Programs' },
    wechat: { zh: '微信咨询', en: 'WeChat' },
    wechatId: { zh: 'WCC_Vancouver', en: 'WCC_Vancouver' },
  },
  footer: {
    tagline: { zh: '温哥华专业游学服务，让孩子走进真正的加拿大课堂', en: "Vancouver's premier study tour service for Chinese K-12 students" },
    programs: { zh: '游学项目', en: 'Programs' },
    learnMore: { zh: '了解更多', en: 'Learn More' },
    contact: { zh: '联系我们', en: 'Contact' },
    shortProgram: { zh: '枫叶启航营（14天）', en: 'Maple Explorer Camp (14 days)' },
    mediumProgram: { zh: '枫叶深浸营（4-6周）', en: 'Maple Immersion Camp (4-6 weeks)' },
    longProgram: { zh: '枫叶学者营（1学期）', en: 'Maple Scholar Program (Semester)' },
    homestayLink: { zh: '寄宿家庭', en: 'Homestay' },
    aboutLink: { zh: '关于我们', en: 'About Us' },
    activitiesLink: { zh: '活动旅行', en: 'Activities' },
    galleryLink: { zh: '精彩瞬间', en: 'Gallery' },
    faqLink: { zh: '常见问题', en: 'FAQ' },
    phone: { zh: '+1 (604) 123-4567', en: '+1 (604) 123-4567' },
    email: { zh: 'info@westcoastconsulting.ca', en: 'info@westcoastconsulting.ca' },
    wechat: { zh: '微信：WCC_Vancouver', en: 'WeChat: WCC_Vancouver' },
    address: { zh: '温哥华，不列颠哥伦比亚省，加拿大', en: 'Vancouver, British Columbia, Canada' },
    copyright: { zh: '© 2024 West Coast Consulting Inc. 版权所有', en: '© 2024 West Coast Consulting Inc. All rights reserved.' },
    privacy: { zh: '隐私政策', en: 'Privacy Policy' },
    bc: { zh: 'BC省注册公司', en: 'BC Registered Company' },
  },
}

export function getText(item: BiText, lang: Lang): string {
  return item[lang]
}
