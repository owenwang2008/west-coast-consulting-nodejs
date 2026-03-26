'use client'

import Link from 'next/link'
import { useLang } from '@/lib/LanguageContext'

export default function Footer() {
  const { t } = useLang()

  return (
    <footer className="bg-[#0D0D0D] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#C0392B] flex items-center justify-center text-xl">🍁</div>
              <div>
                <div className="font-black text-base">West Coast</div>
                <div className="text-white/40 text-xs uppercase tracking-widest">Consulting Inc.</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              {t('温哥华专业游学服务，让中国中小学生走进真正的加拿大课堂。', "Vancouver's premier study tour service, bringing Chinese K-12 students into real Canadian classrooms.")}
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {['💬', '🔴', '📱', '🎵'].map((icon, i) => (
                <button key={i} className="w-9 h-9 bg-white/10 hover:bg-[#C0392B] rounded-lg flex items-center justify-center text-sm transition-colors">
                  {icon}
                </button>
              ))}
            </div>
            <div className="mt-4 inline-flex items-center gap-2 text-xs text-white/30">
              <span>🍁</span>
              <span>{t('BC省注册公司', 'BC Registered Company')}</span>
            </div>
          </div>

          {/* Programs Column */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-5">{t('游学项目', 'Programs')}</h4>
            <ul className="space-y-3">
              {[
                { href: '/programs/short', zh: '枫叶启航营（14天）', en: 'Maple Explorer Camp (14 days)' },
                { href: '/programs/medium', zh: '枫叶深浸营（4-6周）', en: 'Maple Immersion Camp (4-6 weeks)' },
                { href: '/programs/long', zh: '枫叶学者营（1学期）', en: 'Maple Scholar Program (Semester)' },
                { href: '/homestay', zh: '寄宿家庭', en: 'Homestay' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/60 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block">
                    {t(item.zh, item.en)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Learn More Column */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-5">{t('了解更多', 'Learn More')}</h4>
            <ul className="space-y-3">
              {[
                { href: '/about', zh: '关于我们', en: 'About Us' },
                { href: '/activities', zh: '活动旅行', en: 'Activities' },
                { href: '/gallery', zh: '精彩瞬间', en: 'Gallery' },
                { href: '/faq', zh: '常见问题', en: 'FAQ' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/60 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block">
                    {t(item.zh, item.en)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-5">{t('联系我们', 'Contact')}</h4>
            <ul className="space-y-4">
              {[
                { icon: '📞', text: '+1 (604) 123-4567' },
                { icon: '📧', text: 'info@westcoastconsulting.ca' },
                { icon: '💬', text: 'WeChat: WCC_Vancouver' },
                { icon: '📍', text: t('温哥华，不列颠哥伦比亚省，加拿大', 'Vancouver, BC, Canada') },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">{item.icon}</span>
                  <span className="text-white/60 text-sm">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-sm">
            {t('© 2024 West Coast Consulting Inc. 版权所有', '© 2024 West Coast Consulting Inc. All rights reserved.')}
          </p>
          <Link href="/privacy" className="text-white/30 hover:text-white/60 text-sm transition-colors">
            {t('隐私政策', 'Privacy Policy')}
          </Link>
        </div>
      </div>
    </footer>
  )
}
