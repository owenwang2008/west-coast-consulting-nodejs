'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLang } from '@/lib/LanguageContext'
import AnimatedSection from '@/components/ui/AnimatedSection'

type FormData = {
  name: string
  phone: string
  email: string
  childAge: string
  program: string
  message: string
}

const initialForm: FormData = {
  name: '',
  phone: '',
  email: '',
  childAge: '',
  program: '',
  message: '',
}

const programOptions = [
  { value: '', zh: '请选择感兴趣的项目', en: 'Select a program' },
  { value: 'summer-2w', zh: '暑期精英营（2周）', en: 'Summer Elite Camp (2 Weeks)' },
  { value: 'summer-4w', zh: '暑期深度营（4周）', en: 'Summer Intensive Camp (4 Weeks)' },
  { value: 'semester', zh: '学期交流项目（3个月）', en: 'Semester Exchange Program (3 Months)' },
  { value: 'winter', zh: '寒假冬令营（2周）', en: 'Winter Holiday Camp (2 Weeks)' },
  { value: 'custom', zh: '定制化项目', en: 'Custom Program' },
  { value: 'other', zh: '其他/不确定', en: 'Other / Not Sure' },
]

const contactInfo = [
  {
    icon: '📞',
    title: { zh: '电话咨询', en: 'Phone' },
    lines: [
      { text: '+1 (604) 555-0199', href: 'tel:+16045550199' },
      { text: '+86 138-0000-0000', href: 'tel:+8613800000000' },
    ],
  },
  {
    icon: '📧',
    title: { zh: '电子邮件', en: 'Email' },
    lines: [
      { text: 'info@westcoastconsulting.ca', href: 'mailto:info@westcoastconsulting.ca' },
      { text: 'support@westcoastconsulting.ca', href: 'mailto:support@westcoastconsulting.ca' },
    ],
  },
  {
    icon: '📍',
    title: { zh: '办公地址', en: 'Office Address' },
    lines: [
      { text: '1200 West 73rd Ave, Suite 400' },
      { text: 'Vancouver, BC V6P 6G5, Canada' },
    ],
  },
  {
    icon: '🕐',
    title: { zh: '服务时间', en: 'Business Hours' },
    lines: [
      { text: { zh: '周一至周五：9:00 – 18:00 (PST)', en: 'Mon – Fri: 9:00 AM – 6:00 PM (PST)' } },
      { text: { zh: '周末：10:00 – 15:00 (PST)', en: 'Weekends: 10:00 AM – 3:00 PM (PST)' } },
    ],
  },
]

export default function ContactPage() {
  const { t } = useLang()
  const [form, setForm] = useState<FormData>(initialForm)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {}
    if (!form.name.trim()) newErrors.name = t('请填写姓名', 'Name is required')
    if (!form.phone.trim()) newErrors.phone = t('请填写联系电话', 'Phone is required')
    if (!form.email.trim()) {
      newErrors.email = t('请填写邮箱', 'Email is required')
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = t('请填写有效的邮箱地址', 'Please enter a valid email')
    }
    if (!form.childAge.trim()) newErrors.childAge = t('请填写孩子年龄', "Child's age is required")
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1200))
    setSubmitting(false)
    setSubmitted(true)
    setForm(initialForm)
    setErrors({})
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0D2818] py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <AnimatedSection>
            <span className="inline-block bg-[#F0A500]/20 border border-[#F0A500]/30 text-white/80 text-sm px-4 py-2 rounded-full mb-6">
              ✉️ {t('联系我们', 'Contact Us')}
            </span>
            <h1 className="text-white font-black text-5xl md:text-6xl mb-4">
              {t('联系我们', 'Contact Us')}
            </h1>
            <p className="text-white/70 text-xl">
              {t(
                '有任何疑问或想了解更多项目信息，欢迎随时联系我们',
                'Have questions or want to learn more about our programs? We are here to help'
              )}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#FAF7F2] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

            {/* Left: Contact Form */}
            <div className="lg:col-span-3">
              <AnimatedSection>
                <div className="bg-white rounded-3xl shadow-lg p-8 md:p-10">
                  <h2 className="text-[#1A1A1A] font-black text-2xl mb-2">
                    {t('发送咨询', 'Send Inquiry')}
                  </h2>
                  <p className="text-[#777] text-sm mb-8">
                    {t('填写以下表格，我们的顾问将在1个工作日内与您联系', 'Fill in the form below and our consultant will contact you within 1 business day')}
                  </p>

                  {/* Success State */}
                  {submitted && (
                    <div className="mb-6 bg-[#1B4332]/10 border border-[#1B4332]/30 rounded-2xl p-5 flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#1B4332] rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-[#1B4332] font-bold">
                          {t('提交成功！', 'Submitted Successfully!')}
                        </p>
                        <p className="text-[#1B4332]/70 text-sm mt-1">
                          {t(
                            '感谢您的咨询！我们已收到您的信息，顾问将在1个工作日内联系您。',
                            "Thank you for your inquiry! We've received your information and a consultant will contact you within 1 business day."
                          )}
                        </p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {/* Name + Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[#333] text-sm font-semibold mb-1.5">
                          {t('您的姓名', 'Your Name')}
                          <span className="text-[#C0392B] ml-1">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder={t('请输入姓名', 'Enter your name')}
                          className={`w-full px-4 py-3 rounded-xl border text-[#333] text-sm placeholder-[#aaa] focus:outline-none focus:ring-2 transition-all ${
                            errors.name
                              ? 'border-[#C0392B] focus:ring-[#C0392B]/20 bg-red-50'
                              : 'border-[#ddd] focus:ring-[#1B4332]/30 focus:border-[#1B4332] bg-[#fafafa]'
                          }`}
                        />
                        {errors.name && (
                          <p className="text-[#C0392B] text-xs mt-1">{errors.name}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-[#333] text-sm font-semibold mb-1.5">
                          {t('联系电话', 'Phone Number')}
                          <span className="text-[#C0392B] ml-1">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder={t('手机号码', 'Your phone number')}
                          className={`w-full px-4 py-3 rounded-xl border text-[#333] text-sm placeholder-[#aaa] focus:outline-none focus:ring-2 transition-all ${
                            errors.phone
                              ? 'border-[#C0392B] focus:ring-[#C0392B]/20 bg-red-50'
                              : 'border-[#ddd] focus:ring-[#1B4332]/30 focus:border-[#1B4332] bg-[#fafafa]'
                          }`}
                        />
                        {errors.phone && (
                          <p className="text-[#C0392B] text-xs mt-1">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-[#333] text-sm font-semibold mb-1.5">
                        {t('电子邮箱', 'Email Address')}
                        <span className="text-[#C0392B] ml-1">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder={t('您的邮箱地址', 'your@email.com')}
                        className={`w-full px-4 py-3 rounded-xl border text-[#333] text-sm placeholder-[#aaa] focus:outline-none focus:ring-2 transition-all ${
                          errors.email
                            ? 'border-[#C0392B] focus:ring-[#C0392B]/20 bg-red-50'
                            : 'border-[#ddd] focus:ring-[#1B4332]/30 focus:border-[#1B4332] bg-[#fafafa]'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[#C0392B] text-xs mt-1">{errors.email}</p>
                      )}
                    </div>

                    {/* Child Age + Program */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[#333] text-sm font-semibold mb-1.5">
                          {t('孩子年龄', "Child's Age")}
                          <span className="text-[#C0392B] ml-1">*</span>
                        </label>
                        <input
                          type="text"
                          name="childAge"
                          value={form.childAge}
                          onChange={handleChange}
                          placeholder={t('如：12岁 / 初一', 'e.g., 12 / Grade 7')}
                          className={`w-full px-4 py-3 rounded-xl border text-[#333] text-sm placeholder-[#aaa] focus:outline-none focus:ring-2 transition-all ${
                            errors.childAge
                              ? 'border-[#C0392B] focus:ring-[#C0392B]/20 bg-red-50'
                              : 'border-[#ddd] focus:ring-[#1B4332]/30 focus:border-[#1B4332] bg-[#fafafa]'
                          }`}
                        />
                        {errors.childAge && (
                          <p className="text-[#C0392B] text-xs mt-1">{errors.childAge}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-[#333] text-sm font-semibold mb-1.5">
                          {t('感兴趣的项目', 'Interested Program')}
                        </label>
                        <select
                          name="program"
                          value={form.program}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-[#ddd] text-[#333] text-sm bg-[#fafafa] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/30 focus:border-[#1B4332] transition-all appearance-none cursor-pointer"
                        >
                          {programOptions.map(opt => (
                            <option key={opt.value} value={opt.value}>
                              {t(opt.zh, opt.en)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-[#333] text-sm font-semibold mb-1.5">
                        {t('留言/具体问题', 'Message / Specific Questions')}
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder={t(
                          '请描述您的具体需求或问题，我们会针对您的情况给出个性化建议...',
                          'Please describe your specific needs or questions, and we will provide personalized advice...'
                        )}
                        className="w-full px-4 py-3 rounded-xl border border-[#ddd] text-[#333] text-sm placeholder-[#aaa] bg-[#fafafa] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/30 focus:border-[#1B4332] transition-all resize-none"
                      />
                    </div>

                    {/* Privacy Note */}
                    <p className="text-[#aaa] text-xs">
                      {t(
                        '您的信息将严格保密，仅用于项目咨询目的，不会向第三方透露。',
                        'Your information will be kept strictly confidential and used only for program consultation purposes.'
                      )}
                    </p>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 bg-[#1B4332] hover:bg-[#0D2818] disabled:bg-[#1B4332]/50 text-white font-black text-lg rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99] disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                    >
                      {submitting ? (
                        <>
                          <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          {t('发送中...', 'Sending...')}
                        </>
                      ) : (
                        <>
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                          </svg>
                          {t('发送咨询', 'Send Inquiry')}
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </AnimatedSection>
            </div>

            {/* Right: Contact Info */}
            <div className="lg:col-span-2 space-y-5">
              {/* Contact Cards */}
              {contactInfo.map((info, i) => (
                <AnimatedSection key={i} delay={i * 0.08}>
                  <div className="bg-white rounded-2xl shadow-sm p-5 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 bg-[#1B4332]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">{info.icon}</span>
                      </div>
                      <div>
                        <h3 className="text-[#1A1A1A] font-bold text-sm mb-2">
                          {t(info.title.zh, info.title.en)}
                        </h3>
                        <div className="space-y-1">
                          {info.lines.map((line: { text: string | { zh: string; en: string }; href?: string }, j) => {
                            const text = typeof line.text === 'object'
                              ? t(line.text.zh, line.text.en)
                              : line.text
                            return line.href ? (
                              <a
                                key={j}
                                href={line.href}
                                className="block text-[#1B4332] text-sm hover:text-[#C0392B] transition-colors font-medium"
                              >
                                {text}
                              </a>
                            ) : (
                              <p key={j} className="text-[#555] text-sm">{text}</p>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}

              {/* WeChat QR Card */}
              <AnimatedSection delay={0.35}>
                <div className="bg-white rounded-2xl shadow-sm p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-[#1B4332]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">💬</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-[#1A1A1A] font-bold text-sm mb-2">
                        {t('微信咨询', 'WeChat')}
                      </h3>
                      <p className="text-[#777] text-xs mb-3">
                        {t('扫描二维码添加微信，获取即时回复', 'Scan QR code to add WeChat for instant replies')}
                      </p>
                      <div className="flex items-center gap-4">
                        {/* QR Placeholder */}
                        <div className="w-20 h-20 bg-[#FAF7F2] border-2 border-dashed border-[#1B4332]/30 rounded-xl flex items-center justify-center flex-shrink-0">
                          <div className="text-center">
                            <div className="text-2xl mb-0.5">📱</div>
                            <p className="text-[#999] text-[9px]">QR Code</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-[#333] font-bold text-sm">WestCoastEdu</p>
                          <p className="text-[#999] text-xs mt-1">
                            {t('工作时间内30分钟内回复', 'Reply within 30 min during business hours')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              {/* Map Placeholder */}
              <AnimatedSection delay={0.4}>
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                  <div className="bg-[#FAF7F2] aspect-[16/9] flex items-center justify-center border-b border-[#eee]">
                    <div className="text-center">
                      <div className="text-5xl mb-2">🗺️</div>
                      <p className="text-[#999] text-xs">
                        {t('Vancouver, BC, Canada', 'Vancouver, BC, Canada')}
                      </p>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-[#333] text-sm font-semibold">
                      {t('温哥华办公室', 'Vancouver Office')}
                    </p>
                    <p className="text-[#777] text-xs mt-1">
                      1200 West 73rd Ave, Suite 400, Vancouver, BC V6P 6G5
                    </p>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-2 text-[#1B4332] text-xs font-semibold hover:text-[#C0392B] transition-colors"
                    >
                      {t('在Google Maps中查看', 'View on Google Maps')}
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Response Time Banner */}
      <section className="bg-[#1B4332] py-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { icon: '⚡', title: { zh: '极速响应', en: 'Fast Response' }, desc: { zh: '工作时间内30分钟回复', en: 'Response within 30 min during business hours' } },
              { icon: '🌐', title: { zh: '中英双语', en: 'Bilingual Support' }, desc: { zh: '中英文顾问团队为您服务', en: 'Chinese and English consultants available' } },
              { icon: '🆓', title: { zh: '免费咨询', en: 'Free Consultation' }, desc: { zh: '提供免费一对一项目咨询', en: 'Free one-on-one program consultation' } },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="flex flex-col items-center">
                  <span className="text-3xl mb-2">{item.icon}</span>
                  <h3 className="text-white font-bold mb-1">{t(item.title.zh, item.title.en)}</h3>
                  <p className="text-white/60 text-sm">{t(item.desc.zh, item.desc.en)}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0D2818] py-14 text-center">
        <AnimatedSection>
          <p className="text-white/50 text-sm mb-3">{t('也可以直接浏览', 'You can also browse')}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/programs" className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-sm transition-colors">
              {t('项目方案', 'Programs')}
            </Link>
            <Link href="/faq" className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-sm transition-colors">
              {t('常见问题', 'FAQ')}
            </Link>
            <Link href="/activities" className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-sm transition-colors">
              {t('精彩活动', 'Activities')}
            </Link>
            <Link href="/homestay" className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-sm transition-colors">
              {t('寄宿家庭', 'Homestay')}
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  )
}
