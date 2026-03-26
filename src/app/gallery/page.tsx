'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLang } from '@/lib/LanguageContext'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { IMAGES } from '@/lib/images'

const photos = [
  { src: IMAGES.gallery1, title: { zh: '课堂学习', en: 'Classroom Learning' }, category: 'school' },
  { src: IMAGES.gallery2, title: { zh: '寄宿家庭', en: 'Host Family' }, category: 'homestay' },
  { src: IMAGES.gallery3, title: { zh: '课外活动', en: 'Extracurricular' }, category: 'activities' },
  { src: IMAGES.gallery4, title: { zh: '团队合作', en: 'Teamwork' }, category: 'school' },
  { src: IMAGES.gallery5, title: { zh: '好友时光', en: 'Friendship' }, category: 'activities' },
  { src: IMAGES.gallery6, title: { zh: '认真学习', en: 'Focused Learning' }, category: 'school' },
  { src: IMAGES.gallery7, title: { zh: '校园生活', en: 'Campus Life' }, category: 'school' },
  { src: IMAGES.gallery8, title: { zh: '温哥华探索', en: 'Vancouver Exploration' }, category: 'activities' },
  { src: IMAGES.gallery9, title: { zh: '自然冒险', en: 'Nature Adventure' }, category: 'activities' },
  { src: IMAGES.gallery10, title: { zh: '滑雪体验', en: 'Ski Experience' }, category: 'activities' },
  { src: IMAGES.gallery11, title: { zh: '文化交流', en: 'Cultural Exchange' }, category: 'activities' },
  { src: IMAGES.gallery12, title: { zh: '美好回忆', en: 'Beautiful Memories' }, category: 'homestay' },
]

const categories = [
  { key: 'all', zh: '全部', en: 'All' },
  { key: 'school', zh: '学校', en: 'School' },
  { key: 'activities', zh: '活动', en: 'Activities' },
  { key: 'homestay', zh: '寄宿', en: 'Homestay' },
]

export default function GalleryPage() {
  const { t } = useLang()

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0D2818] py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image src={IMAGES.studentsGroup} alt="" fill className="object-cover" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <AnimatedSection>
            <span className="inline-block bg-[#F0A500]/20 border border-[#F0A500]/30 text-white/80 text-sm px-4 py-2 rounded-full mb-6">
              📸 {t('相册', 'Gallery')}
            </span>
            <h1 className="text-white font-black text-5xl md:text-6xl mb-4">
              {t('精彩瞬间', 'Memorable Moments')}
            </h1>
            <p className="text-white/70 text-xl">
              {t('每一张照片都是一段珍贵的记忆，每一个笑容都是成长的印记', 'Every photo is a precious memory, every smile a mark of growth')}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Category Filter (visual only) */}
      <section className="bg-[#1B4332] py-5 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 overflow-x-auto scrollbar-none pb-1">
            <span className="text-white/50 text-sm flex-shrink-0 mr-2">{t('分类:', 'Filter:')}</span>
            {categories.map((cat, i) => (
              <span
                key={i}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold transition-colors cursor-default ${
                  i === 0
                    ? 'bg-[#F0A500] text-[#0D2818]'
                    : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'
                }`}
              >
                {t(cat.zh, cat.en)}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="bg-[#FAF7F2] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Stats Row */}
          <AnimatedSection className="flex items-center justify-between mb-8">
            <p className="text-[#555] text-sm">
              {t(`共 ${photos.length} 张照片`, `${photos.length} photos`)}
            </p>
            <p className="text-[#999] text-xs">
              {t('悬停查看标题', 'Hover to see title')}
            </p>
          </AnimatedSection>

          {/* Masonry Grid using CSS columns */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {photos.map((photo, i) => (
              <AnimatedSection key={i} delay={i * 0.04} className="break-inside-avoid">
                <div className="relative rounded-2xl overflow-hidden group shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <Image
                    src={photo.src}
                    alt={photo.title.zh}
                    width={600}
                    height={i % 3 === 1 ? 500 : 400}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-black/40 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full">
                      {t(
                        categories.find(c => c.key === photo.category)?.zh ?? '',
                        categories.find(c => c.key === photo.category)?.en ?? ''
                      )}
                    </span>
                  </div>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Title on Hover */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-white font-bold text-base">{t(photo.title.zh, photo.title.en)}</p>
                  </div>
                  {/* Expand Icon */}
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    </svg>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Load More (decorative) */}
          <AnimatedSection className="text-center mt-14">
            <p className="text-[#999] text-sm mb-4">
              {t('更多精彩照片即将更新', 'More photos coming soon')}
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 border border-[#1B4332]/30 text-[#1B4332] rounded-full text-sm font-semibold opacity-60">
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              {t('持续更新中', 'Continuously Updated')}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonial Strip */}
      <section className="bg-[#1B4332] py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <AnimatedSection>
            <div className="flex flex-wrap justify-center gap-6">
              {[
                { num: '500+', label: { zh: '学生参与', en: 'Students Enrolled' } },
                { num: '1000+', label: { zh: '精彩照片', en: 'Memorable Photos' } },
                { num: '98%', label: { zh: '家长满意度', en: 'Parent Satisfaction' } },
              ].map((stat, i) => (
                <div key={i} className="text-center px-8">
                  <div className="text-white font-black text-4xl mb-1">{stat.num}</div>
                  <div className="text-white/60 text-sm">{t(stat.label.zh, stat.label.en)}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0D2818] py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image src={IMAGES.gallery5} alt="" fill className="object-cover" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-white font-black text-4xl mb-4">
              {t('让您的孩子成为下一个故事', 'Let Your Child Be the Next Story')}
            </h2>
            <p className="text-white/60 text-lg mb-8">
              {t(
                '加入我们，开启属于孩子的加拿大游学之旅，留下一生难忘的精彩瞬间',
                "Join us and start your child's Canadian study tour adventure, creating unforgettable memories for a lifetime"
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-block px-10 py-4 bg-[#C0392B] hover:bg-[#E74C3C] text-white font-black rounded-xl hover:scale-105 transition-all text-lg"
              >
                {t('立即报名', 'Enroll Now')}
              </Link>
              <Link
                href="/programs"
                className="inline-block px-10 py-4 bg-white/10 border border-white/30 hover:bg-white/20 text-white font-black rounded-xl hover:scale-105 transition-all text-lg"
              >
                {t('了解项目', 'View Programs')}
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
