'use client'

import Link from 'next/link'
import { useLang } from '@/lib/LanguageContext'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function ContactCTA() {
  const { t } = useLang()

  return (
    <section className="bg-gradient-to-r from-[#C0392B] to-[#922b21] py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <h2 className="text-white font-black text-4xl md:text-5xl mb-4">
            {t('准备好了吗？', "Ready to Begin?")}
          </h2>
          <p className="text-white/80 text-xl mb-4">
            {t('让孩子开启真正的加拿大学习之旅', "Start your child's authentic Canadian learning journey")}
          </p>
          <p className="text-white/60 text-base mb-10">
            {t('立即预约免费咨询，我们的专业顾问为您量身定制方案', 'Book a free consultation — our expert advisors will create a personalized plan for your child')}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="px-10 py-4 bg-white text-[#C0392B] font-black rounded-xl hover:shadow-2xl hover:scale-105 transition-all text-lg"
            >
              {t('📅 预约免费咨询', '📅 Book Free Consultation')}
            </Link>
            <Link
              href="/programs"
              className="px-10 py-4 border-2 border-white/50 text-white font-bold rounded-xl hover:bg-white/10 hover:border-white transition-all text-lg"
            >
              {t('查看所有项目', 'View All Programs')}
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-6 text-white/60 text-sm">
            <span>💬 {t('微信：WCC_Vancouver', 'WeChat: WCC_Vancouver')}</span>
            <span>📞 +1 (604) 123-4567</span>
            <span>📧 info@westcoastconsulting.ca</span>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
