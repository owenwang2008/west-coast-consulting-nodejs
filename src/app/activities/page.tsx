'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLang } from '@/lib/LanguageContext'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { IMAGES } from '@/lib/images'

const activities = [
  {
    id: 'whistler',
    image: IMAGES.whistler,
    badge: { zh: '冬夏两季', en: 'Winter & Summer' },
    title: { zh: '惠斯勒山度假村', en: 'Whistler Mountain Resort' },
    subtitle: { zh: '世界顶级滑雪胜地', en: "World's Premier Ski Destination" },
    desc: {
      zh: '惠斯勒是北美最大的滑雪度假区，距温哥华仅两小时车程。冬季滑雪、夏季徒步，四季皆宜。孩子们将在专业教练指导下体验滑雪或滑板，感受雪山壮阔风光，同时培养挑战自我的勇气。',
      en: "Whistler is North America's largest ski resort, just two hours from Vancouver. Perfect for skiing in winter and hiking in summer. Students enjoy professional ski or snowboard lessons, breathtaking mountain scenery, and build confidence by challenging themselves.",
    },
    highlights: [
      { zh: '专业滑雪/单板教学课程', en: 'Professional ski/snowboard lessons' },
      { zh: '夏季高山徒步探险', en: 'Summer alpine hiking adventures' },
      { zh: '山顶观景台360°全景', en: '360° panoramic summit views' },
      { zh: '奥林匹克广场文化体验', en: 'Olympic Plaza cultural experience' },
    ],
    color: '#1B4332',
    reverse: false,
  },
  {
    id: 'victoria',
    image: IMAGES.victoria,
    badge: { zh: '一日游', en: 'Day Trip' },
    title: { zh: '维多利亚岛', en: 'Victoria Island' },
    subtitle: { zh: '布查特花园 · 英伦风情小城', en: 'Butchart Gardens · English Charm' },
    desc: {
      zh: '维多利亚是不列颠哥伦比亚省的省会，保留着浓郁的英国殖民风情。参观世界著名的布查特花园，漫步维多利亚内港，感受典雅的英式建筑与文化氛围，是了解加拿大历史的绝佳机会。',
      en: "Victoria is British Columbia's capital, retaining rich British colonial charm. Visit the world-famous Butchart Gardens, stroll along Victoria's Inner Harbour, and experience elegant British architecture. An excellent opportunity to understand Canadian history.",
    },
    highlights: [
      { zh: '布查特花园四季主题花展', en: 'Butchart Gardens seasonal floral exhibitions' },
      { zh: '维多利亚内港游览', en: 'Victoria Inner Harbour tour' },
      { zh: '英式下午茶体验', en: 'Traditional English afternoon tea' },
      { zh: '省议会大厦参观', en: 'BC Legislative Assembly tour' },
    ],
    color: '#0D2818',
    reverse: true,
  },
  {
    id: 'campus',
    image: IMAGES.campus,
    badge: { zh: '学术探索', en: 'Academic Exploration' },
    title: { zh: 'UBC / SFU 大学参观', en: 'UBC / SFU Campus Tours' },
    subtitle: { zh: '世界百强大学 · 点燃学术梦想', en: 'World Top 100 Universities · Ignite Academic Dreams' },
    desc: {
      zh: '参观不列颠哥伦比亚大学（UBC）和西蒙弗雷泽大学（SFU）这两所世界排名前列的顶尖学府。在专业导游带领下了解校园文化、学术氛围，与在读学生交流，为孩子的未来留学之路种下种子。',
      en: 'Visit the University of British Columbia (UBC) and Simon Fraser University (SFU), two world-ranked universities. Learn about campus culture and academic life with professional guides, interact with current students, and plant the seeds for your child\'s future study abroad journey.',
    },
    highlights: [
      { zh: 'UBC玫瑰花园与人类学博物馆', en: 'UBC Rose Garden and Museum of Anthropology' },
      { zh: 'SFU山顶校园壮观风景', en: 'SFU mountaintop campus spectacular views' },
      { zh: '与在读大学生面对面交流', en: 'Face-to-face exchange with current students' },
      { zh: '了解加拿大大学申请流程', en: 'Learn about Canadian university application process' },
    ],
    color: '#1B4332',
    reverse: false,
  },
  {
    id: 'capilano',
    image: IMAGES.capilano,
    badge: { zh: '户外探险', en: 'Outdoor Adventure' },
    title: { zh: '卡皮拉诺吊桥', en: 'Capilano Suspension Bridge' },
    subtitle: { zh: '70米高空 · 137米长吊桥', en: '70m High · 137m Long Suspension Bridge' },
    desc: {
      zh: '卡皮拉诺吊桥是温哥华最具代表性的自然景观之一。悬挂于70米高空、横跨137米的吊桥让人心跳加速。园区内还有树梢步道（Treetops Adventure）和悬崖步行栈道，让孩子体验征服恐惧、融入大自然的独特感受。',
      en: 'Capilano Suspension Bridge is one of Vancouver\'s most iconic natural landmarks. The bridge suspended 70 meters high and 137 meters long will make hearts race. The park also features Treetops Adventure and Cliffwalk, giving children the unique experience of overcoming fears and connecting with nature.',
    },
    highlights: [
      { zh: '世界著名吊桥步行体验', en: 'Walk the world-famous suspension bridge' },
      { zh: '树梢冒险步道探索', en: 'Treetops Adventure trail exploration' },
      { zh: '悬崖玻璃栈道行走', en: 'Cliffwalk glass walkway experience' },
      { zh: '原住民文化与图腾柱展示', en: 'Indigenous culture and totem pole exhibitions' },
    ],
    color: '#0D2818',
    reverse: true,
  },
  {
    id: 'stanleyPark',
    image: IMAGES.stanleyPark,
    badge: { zh: '城市绿肺', en: 'Urban Nature' },
    title: { zh: '斯坦利公园', en: 'Stanley Park' },
    subtitle: { zh: '温哥华标志性城市公园', en: "Vancouver's Iconic Urban Park" },
    desc: {
      zh: '斯坦利公园是北美最大的城市公园之一，面积达405公顷，毗邻温哥华市中心。环海堤骑行、图腾柱参观、水族馆探索……公园融合了壮丽自然景观与丰富文化体验，是了解温哥华城市魅力的最佳地点。',
      en: "Stanley Park is one of North America's largest urban parks at 405 hectares, adjacent to downtown Vancouver. Seawall cycling, totem pole visits, aquarium exploration — the park combines magnificent natural scenery with rich cultural experiences, making it the best place to discover Vancouver's urban charm.",
    },
    highlights: [
      { zh: '环海堤自行车道骑行', en: 'Seawall cycling path ride' },
      { zh: '温哥华水族馆参观', en: 'Vancouver Aquarium visit' },
      { zh: '原住民图腾柱文化学习', en: 'Indigenous totem pole cultural learning' },
      { zh: '俯瞰温哥华城市海湾全景', en: 'Panoramic views of Vancouver harbour' },
    ],
    color: '#1B4332',
    reverse: false,
  },
  {
    id: 'workshops',
    image: IMAGES.scienceLab,
    badge: { zh: 'STEM + 艺术', en: 'STEM + Arts' },
    title: { zh: '文化与创意工作坊', en: 'Cultural & Creative Workshops' },
    subtitle: { zh: 'STEM科学 · 艺术创作 · 加拿大文化体验', en: 'STEM Science · Arts Creation · Canadian Culture' },
    desc: {
      zh: '除户外探险外，我们还安排丰富的室内文化与创意工作坊。STEM科学实验让孩子动手探索科学奥秘；艺术创作课程激发创造力；加拿大原住民文化体验课让孩子深入了解多元文化，拓展国际视野。',
      en: 'Beyond outdoor adventures, we offer enriching indoor cultural and creative workshops. STEM science experiments let children explore scientific mysteries hands-on; art creation courses spark creativity; Canadian Indigenous cultural experience classes help students deeply understand multiculturalism and expand their global perspective.',
    },
    highlights: [
      { zh: 'STEM科学实验与编程入门', en: 'STEM science experiments and intro to coding' },
      { zh: '加拿大艺术创作工作坊', en: 'Canadian arts and crafts creation workshop' },
      { zh: '原住民传统文化体验课', en: 'Indigenous traditional culture experience class' },
      { zh: '英语辩论与演讲训练', en: 'English debate and public speaking training' },
    ],
    color: '#0D2818',
    reverse: true,
  },
]

const locations = [
  { name: { zh: '温哥华市区', en: 'Vancouver City' }, items: ['Stanley Park', 'UBC Campus', 'Gastown'] },
  { name: { zh: '北温哥华', en: 'North Vancouver' }, items: ['Capilano Bridge', 'Grouse Mountain', 'Lonsdale Quay'] },
  { name: { zh: '维多利亚', en: 'Victoria' }, items: ['Butchart Gardens', 'Inner Harbour', 'BC Legislature'] },
  { name: { zh: '惠斯勒', en: 'Whistler' }, items: ['Whistler Mountain', 'Olympic Plaza', 'Village Stroll'] },
]

export default function ActivitiesPage() {
  const { t } = useLang()

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative bg-[#0D2818] py-24 overflow-hidden">
        <Image src={IMAGES.mountains} alt="Activities" fill className="object-cover opacity-20" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <AnimatedSection>
            <span className="inline-block bg-[#F0A500]/20 border border-[#F0A500]/30 text-white/80 text-sm px-4 py-2 rounded-full mb-6">
              🎒 {t('精彩活动', 'Activities')}
            </span>
            <h1 className="text-white font-black text-5xl md:text-6xl mb-4">
              {t('探索加拿大精彩', 'Explore the Best of Canada')}
            </h1>
            <p className="text-white/70 text-xl max-w-2xl mx-auto">
              {t(
                '6大精心策划的活动，让孩子在真实的自然与文化场景中成长、探索、留下一生难忘的记忆',
                '6 carefully curated activities helping children grow, explore, and create unforgettable memories in real natural and cultural settings'
              )}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Activity Count Banner */}
      <section className="bg-[#1B4332] py-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: '6', label: { zh: '精选活动目的地', en: 'Curated Destinations' } },
              { num: '14+', label: { zh: '活动项目', en: 'Activity Items' } },
              { num: '4', label: { zh: '城市探索', en: 'Cities to Explore' } },
              { num: '100%', label: { zh: '安全陪同', en: 'Supervised Safety' } },
            ].map((stat, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="text-white font-black text-3xl md:text-4xl mb-1">{stat.num}</div>
                <div className="text-white/60 text-sm">{t(stat.label.zh, stat.label.en)}</div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Activity Sections */}
      {activities.map((activity, index) => (
        <section
          key={activity.id}
          className="py-20"
          style={{ backgroundColor: index % 2 === 0 ? '#FAF7F2' : '#F0EDE8' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${activity.reverse ? 'lg:grid-flow-dense' : ''}`}>
              {/* Image */}
              <AnimatedSection className={activity.reverse ? 'lg:col-start-2' : ''}>
                <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
                  <Image
                    src={activity.image}
                    alt={activity.title.en}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div
                    className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-white text-xs font-bold"
                    style={{ backgroundColor: activity.color }}
                  >
                    {t(activity.badge.zh, activity.badge.en)}
                  </div>
                </div>
              </AnimatedSection>

              {/* Content */}
              <AnimatedSection delay={0.1} className={activity.reverse ? 'lg:col-start-1 lg:row-start-1' : ''}>
                <div className="space-y-5">
                  <div>
                    <p className="text-[#C0392B] font-bold text-sm mb-2 uppercase tracking-wider">
                      {t(activity.badge.zh, activity.badge.en)}
                    </p>
                    <h2 className="text-[#1A1A1A] font-black text-3xl md:text-4xl mb-2">
                      {t(activity.title.zh, activity.title.en)}
                    </h2>
                    <p className="text-[#1B4332] font-semibold text-lg">
                      {t(activity.subtitle.zh, activity.subtitle.en)}
                    </p>
                  </div>
                  <p className="text-[#555] text-base leading-relaxed">
                    {t(activity.desc.zh, activity.desc.en)}
                  </p>
                  <div className="bg-white rounded-2xl p-5 shadow-sm">
                    <h4 className="text-[#1A1A1A] font-bold text-sm mb-3 uppercase tracking-wide">
                      {t('活动亮点', 'Highlights')}
                    </h4>
                    <ul className="space-y-2">
                      {activity.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <span
                            className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                            style={{ backgroundColor: activity.color }}
                          >
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </span>
                          <span className="text-[#444] text-sm">{t(h.zh, h.en)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      ))}

      {/* Locations Overview */}
      <section className="bg-[#0D2818] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-white font-black text-4xl mb-4">
              {t('活动覆盖区域', 'Activity Locations')}
            </h2>
            <p className="text-white/60 text-lg">
              {t('温哥华及周边最精华的目的地，一次探索', 'The best destinations in and around Vancouver, explored in one trip')}
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {locations.map((loc, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="bg-white/10 border border-white/20 rounded-2xl p-5 hover:bg-white/15 transition-colors">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-[#F0A500]" />
                    <h3 className="text-white font-bold text-base">{t(loc.name.zh, loc.name.en)}</h3>
                  </div>
                  <ul className="space-y-2">
                    {loc.items.map((item, j) => (
                      <li key={j} className="text-white/60 text-sm flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-white/40 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Map Placeholder */}
          <AnimatedSection delay={0.3} className="mt-10">
            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden aspect-[16/5] flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl mb-3">🗺️</div>
                <p className="text-white/40 text-sm">{t('温哥华及周边活动地图', 'Vancouver & Surrounding Activity Map')}</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#1B4332] to-[#0D2818] py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image src={IMAGES.stanleyPark} alt="" fill className="object-cover" />
        </div>
        <div className="relative z-10">
          <AnimatedSection>
            <h2 className="text-white font-black text-4xl mb-4">
              {t('让孩子的夏天充满冒险', "Fill Your Child's Summer with Adventure")}
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
              {t(
                '所有活动均有专业管理老师全程陪同，安全、有趣、充实',
                'All activities are accompanied by professional supervisors — safe, fun, and enriching'
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/programs"
                className="inline-block px-10 py-4 bg-[#C0392B] hover:bg-[#E74C3C] text-white font-black rounded-xl hover:scale-105 transition-all text-lg"
              >
                {t('查看项目方案', 'View Programs')}
              </Link>
              <Link
                href="/contact"
                className="inline-block px-10 py-4 bg-white/10 border border-white/30 hover:bg-white/20 text-white font-black rounded-xl hover:scale-105 transition-all text-lg"
              >
                {t('立即报名', 'Enroll Now')}
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
