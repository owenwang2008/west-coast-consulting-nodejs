'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLang } from '@/lib/LanguageContext'
import AnimatedSection from '@/components/ui/AnimatedSection'

const faqs = [
  {
    category: { zh: '项目信息', en: 'Program Info' },
    q: { zh: '西海岸游学和普通旅游团有什么区别？', en: "What's the difference between West Coast Study Tour and a regular tour group?" },
    a: {
      zh: '西海岸游学不是简单的观光旅游。我们的项目以真实加拿大学校的正式课堂学习为核心，结合深度文化沉浸、寄宿家庭生活和精选户外活动。学生在此期间持加拿大学校颁发的正式学籍，获得真实学分记录，而非仅仅游览景点。',
      en: "West Coast Study Tour is not simple sightseeing. Our program centers on authentic classroom learning in real Canadian schools, combined with deep cultural immersion, homestay family life, and curated outdoor activities. Students hold official enrollment status and receive real academic credit records, not just sightseeing.",
    },
  },
  {
    category: { zh: '费用', en: 'Pricing' },
    q: { zh: '项目费用包含哪些内容？有哪些不包含？', en: 'What is included in the program fee? What is excluded?' },
    a: {
      zh: '费用包含：加拿大学校学费、寄宿家庭住宿和餐饮、全程活动费用、管理老师服务费、接送机费用、基础保险、结业证书。不包含：国际机票、签证费、个人消费（零花钱建议每周100-150加元）、额外购物费用、部分高档活动的升级费用。',
      en: 'Included: Canadian school tuition, homestay accommodation and meals, all activity fees, supervisor service fees, airport transfers, basic insurance, graduation certificate. Excluded: International airfare, visa fees, personal spending (recommended CAD 100-150/week allowance), additional shopping, optional activity upgrades.',
    },
  },
  {
    category: { zh: '签证', en: 'Visa' },
    q: { zh: '孩子需要申请什么类型的签证？申请难吗？', en: "What type of visa does my child need? Is it difficult to obtain?" },
    a: {
      zh: '根据项目时长，学生需要申请加拿大学生访问签证（Student Direct Stream）或旅游签证。我们的项目时长通常在6个月以内，多数情况下申请旅游签证即可。我们提供完整的签证申请指导服务，包括材料准备、填表辅助和问题解答，历史申请通过率超过95%。',
      en: 'Depending on program duration, students need a Canadian Student Direct Stream visa or visitor visa. Our programs are typically under 6 months, so a visitor visa usually suffices. We provide complete visa application guidance including document preparation, form assistance, and Q&A. Our historical approval rate exceeds 95%.',
    },
  },
  {
    category: { zh: '安全', en: 'Safety' },
    q: { zh: '孩子在加拿大的安全如何保障？', en: "How is my child's safety ensured in Canada?" },
    a: {
      zh: '安全是我们的最高优先级。我们的安全体系包括：（1）全程中文管理老师驻守；（2）24/7双语紧急热线；（3）每日签到制度；（4）所有寄宿家庭100%背景调查；（5）备用寄宿家庭预案；（6）学生出行全程陪同；（7）完善的医疗和意外保险。家长可通过我们的APP实时了解孩子的日常动态。',
      en: "Safety is our top priority. Our safety system includes: (1) Full-time Chinese supervisors on-site; (2) 24/7 bilingual emergency hotline; (3) Daily check-in system; (4) 100% background-checked host families; (5) Backup host family protocol; (6) Accompanied outings; (7) Comprehensive medical and accident insurance. Parents can track daily updates via our app in real-time.",
    },
  },
  {
    category: { zh: '英语要求', en: 'English Requirements' },
    q: { zh: '孩子英语不好可以参加吗？有英语水平要求吗？', en: "Can my child join if their English is not strong? Are there English requirements?" },
    a: {
      zh: '没有严格的英语入学门槛。我们的项目专为提升英语而设计，有专业ESL（英语作为第二语言）课程辅助。不过，建议具备基础英语沟通能力（大约小学六年级水平）。我们会根据孩子的英语水平进行分班，让每个孩子都能在适合自己的环境中快速进步。',
      en: 'There is no strict English entry requirement. Our program is designed to improve English, with professional ESL (English as a Second Language) support courses. However, basic English communication ability (approximately Grade 6 level) is recommended. We place students by English level so every child can progress rapidly in an appropriate environment.',
    },
  },
  {
    category: { zh: '团队规模', en: 'Group Size' },
    q: { zh: '每个团的人数是多少？老师和学生的比例如何？', en: 'How many students are in each group? What is the teacher-to-student ratio?' },
    a: {
      zh: '我们严格控制每团规模在15-25人，以保证每位学生都能获得充分关注。管理老师与学生的比例通常为1:8至1:10。这样的小团规模既保证了安全管理，又能让孩子在同伴中建立深厚友谊，同时不失去与加拿大本地学生交流的机会。',
      en: 'We strictly limit each group to 15-25 students to ensure every student receives adequate attention. The supervisor-to-student ratio is typically 1:8 to 1:10. This small group size ensures safe management while allowing children to build close friendships with peers, without losing opportunities to interact with local Canadian students.',
    },
  },
  {
    category: { zh: '寄宿家庭', en: 'Homestay' },
    q: { zh: '孩子能和朋友住在同一个寄宿家庭吗？', en: 'Can my child stay in the same homestay as their friend?' },
    a: {
      zh: '可以提出申请，我们会尽量安排。但出于英语浸沉式学习的考虑，我们通常建议每个家庭最多安排2名中国学生，且鼓励学生与家庭成员多交流，减少与同学的中文交流，以最大化英语学习效果。最终安排取决于家庭接待能力和地理位置。',
      en: 'You may request this and we will try to accommodate. However, for English immersion learning purposes, we typically recommend a maximum of 2 Chinese students per family, and encourage students to interact more with family members and reduce Chinese conversations with classmates to maximize English learning. Final arrangements depend on host family capacity and location.',
    },
  },
  {
    category: { zh: '日常生活', en: 'Daily Life' },
    q: { zh: '孩子能带手机和电子设备吗？如何联系孩子？', en: 'Can my child bring a phone and electronic devices? How can I contact my child?' },
    a: {
      zh: '可以带手机。我们会为孩子办理当地SIM卡，方便与家人保持联系。我们建议家长每天固定时间（如晚餐后）与孩子视频通话15-20分钟，保持适度联系。我们会引导孩子合理使用电子设备，在学校时间和活动时段会要求孩子收起手机，保证全身心投入学习和体验。',
      en: 'Phones are allowed. We arrange local SIM cards for children to stay in contact with family. We recommend parents schedule a fixed daily video call (e.g., after dinner) of 15-20 minutes for moderate contact. We guide children on responsible device use — phones are put away during school hours and activities to ensure full engagement in learning and experiences.',
    },
  },
  {
    category: { zh: '行前准备', en: 'Preparation' },
    q: { zh: '孩子需要带什么？有行前准备清单吗？', en: 'What should my child bring? Is there a preparation checklist?' },
    a: {
      zh: '报名确认后我们会提供详细的行前准备清单。基本必备品包括：护照和签证材料（原件）、适合加拿大天气的衣物（四季分明，建议分层穿着）、日常药品、学习用品、少量加元现金（200加元左右）、个人护理用品。无需携带大量行李，寄宿家庭会提供毛巾、床上用品等。',
      en: 'We provide a detailed preparation checklist after enrollment confirmation. Basic essentials include: passport and visa documents (originals), clothing suitable for Canadian weather (four distinct seasons, layering recommended), daily medications, school supplies, a small amount of Canadian cash (around CAD 200), and personal care items. No need for excessive luggage — host families provide towels, bedding, etc.',
    },
  },
  {
    category: { zh: '机票', en: 'Flights' },
    q: { zh: '机票需要自己购买吗？可以统一订票吗？', en: 'Do I need to book flights myself? Can we book as a group?' },
    a: {
      zh: '机票需要家长自行购买，不含在项目费用中。我们会提供具体的出发和返回日期，建议选择直飞温哥华国际机场（YVR）的航班。我们可以协助组织同城学生拼团购票，通常能获得团体折扣。出发当天我们的工作人员会在机场集合，统一办理登机手续，并有全程领队陪同。',
      en: 'Flights must be purchased by parents separately and are not included in the program fee. We provide specific departure and return dates, and recommend direct flights to Vancouver International Airport (YVR). We can help organize group ticket purchasing for students from the same city, often securing group discounts. On departure day, our staff will meet at the airport, handle check-in together, and travel with a group leader throughout.',
    },
  },
  {
    category: { zh: '保险', en: 'Insurance' },
    q: { zh: '项目包含保险吗？保障范围是什么？', en: 'Is insurance included? What is the coverage?' },
    a: {
      zh: '项目包含基础医疗和意外保险，保障范围包括：就医费用（含急诊）、意外伤害、行李损失（有限度）、个人责任险。保额通常为100万加元医疗保障。我们建议家长额外购买航空延误险和更全面的旅行保险。出发前我们会提供完整的保险说明文件。',
      en: 'The program includes basic medical and accident insurance covering: medical expenses (including emergency), accidental injury, limited baggage loss, and personal liability. Coverage is typically CAD 1 million for medical protection. We recommend parents additionally purchase flight delay and more comprehensive travel insurance. Complete insurance documentation is provided before departure.',
    },
  },
  {
    category: { zh: '报名流程', en: 'Enrollment' },
    q: { zh: '如何报名？报名截止日期是什么时候？', en: 'How do I enroll? When is the enrollment deadline?' },
    a: {
      zh: '报名流程：（1）填写在线咨询表或联系我们的顾问；（2）参加免费的项目说明会（线上或线下）；（3）确认报名并签署协议；（4）缴纳定金（通常为总费用的30%）；（5）开始办理签证和行前准备；（6）出发前缴清尾款。建议提前3-6个月报名，暑期项目名额通常在3月前会满额。',
      en: 'Enrollment steps: (1) Fill out the online inquiry form or contact our consultant; (2) Attend a free program information session (online or in-person); (3) Confirm enrollment and sign agreement; (4) Pay deposit (typically 30% of total fee); (5) Begin visa application and pre-departure preparation; (6) Pay remaining balance before departure. We recommend enrolling 3-6 months in advance — summer program spots typically fill by March.',
    },
  },
]

export default function FAQPage() {
  const { t } = useLang()
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const handleToggle = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index))
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0D2818] py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <AnimatedSection>
            <span className="inline-block bg-[#F0A500]/20 border border-[#F0A500]/30 text-white/80 text-sm px-4 py-2 rounded-full mb-6">
              ❓ {t('常见问题', 'FAQ')}
            </span>
            <h1 className="text-white font-black text-5xl md:text-6xl mb-4">
              {t('常见问题解答', 'Frequently Asked Questions')}
            </h1>
            <p className="text-white/70 text-xl">
              {t(
                '我们收集了家长们最常问到的问题，帮助您全面了解我们的项目',
                'We have compiled the most frequently asked questions to help you fully understand our program'
              )}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Quick Nav */}
      <section className="bg-[#1B4332] py-6">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {['项目信息', '费用', '签证', '安全', '寄宿家庭', '报名流程'].map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white/70 hover:text-white text-sm rounded-full transition-colors cursor-default"
              >
                {t(tag, ['Program Info', 'Pricing', 'Visa', 'Safety', 'Homestay', 'Enrollment'][i])}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-[#FAF7F2] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i
              return (
                <AnimatedSection key={i} delay={i * 0.04}>
                  <div
                    className={`bg-white rounded-2xl shadow-sm overflow-hidden transition-all duration-300 ${
                      isOpen ? 'shadow-md ring-2 ring-[#1B4332]/20' : 'hover:shadow-md'
                    }`}
                  >
                    {/* Question Row */}
                    <button
                      onClick={() => handleToggle(i)}
                      className="w-full text-left px-6 py-5 flex items-start gap-4 group"
                      aria-expanded={isOpen}
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#1B4332]/10 text-[#1B4332] text-xs font-bold">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-semibold text-[#C0392B] uppercase tracking-wide">
                            {t(faq.category.zh, faq.category.en)}
                          </span>
                        </div>
                        <p className="text-[#1A1A1A] font-bold text-base leading-snug group-hover:text-[#1B4332] transition-colors">
                          {t(faq.q.zh, faq.q.en)}
                        </p>
                      </div>
                      <div className="flex-shrink-0 mt-1">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                            isOpen ? 'bg-[#1B4332] rotate-180' : 'bg-[#1B4332]/10 group-hover:bg-[#1B4332]/20'
                          }`}
                        >
                          <svg
                            className={`w-4 h-4 transition-colors ${isOpen ? 'text-white' : 'text-[#1B4332]'}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.5}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </button>

                    {/* Answer Panel */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="px-6 pb-6 pt-0">
                        <div className="ml-11 pl-0 border-l-2 border-[#1B4332]/20 pl-4">
                          <p className="text-[#555] text-sm leading-relaxed">
                            {t(faq.a.zh, faq.a.en)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>

          {/* Still have questions */}
          <AnimatedSection delay={0.3} className="mt-14 text-center">
            <div className="bg-[#1B4332] rounded-3xl p-8">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-white font-black text-2xl mb-3">
                {t('还有其他问题？', 'Still have questions?')}
              </h3>
              <p className="text-white/60 text-sm mb-6">
                {t(
                  '我们的顾问团队随时为您解答，提供免费的一对一项目咨询服务',
                  'Our consultant team is always available for free one-on-one program consultations'
                )}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  href="/contact"
                  className="inline-block px-8 py-3 bg-[#C0392B] hover:bg-[#E74C3C] text-white font-bold rounded-xl hover:scale-105 transition-all"
                >
                  {t('联系我们', 'Contact Us')}
                </Link>
                <a
                  href="tel:+16045550199"
                  className="inline-block px-8 py-3 bg-white/10 border border-white/20 hover:bg-white/20 text-white font-bold rounded-xl hover:scale-105 transition-all"
                >
                  {t('电话咨询', 'Call Us')}
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-gradient-to-r from-[#C0392B] to-[#922b21] py-14 text-center">
        <AnimatedSection>
          <h2 className="text-white font-black text-3xl mb-4">
            {t('准备好开始了吗？', 'Ready to Get Started?')}
          </h2>
          <p className="text-white/80 text-base mb-6">
            {t('现在报名，锁定暑期名额', 'Enroll now to secure your summer spot')}
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-white text-[#C0392B] font-black rounded-xl hover:scale-105 transition-transform text-lg shadow-lg"
          >
            {t('立即报名', 'Enroll Now')}
          </Link>
        </AnimatedSection>
      </section>
    </div>
  )
}
