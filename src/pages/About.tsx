import {
  Target,
  Eye,
  Heart,
  Award,
  Users,
  TrendingUp,
  Rocket,
  Lightbulb,
} from 'lucide-react'
import { SEO } from '../components/SEO'

const pageSEO = {
  title: '关于我们 - 华企智能 | AI智能体定制开发领先企业',
  description: '华企智能成立于2020年，总部位于深圳南山科技园。以"让AI赋能每一家企业"为使命，汇聚顶级AI技术专家，提供AI智能体定制、GEO搜索优化、AI数字员工等服务。',
  keywords: '关于我们,AI企业,深圳AI公司,AI智能体定制,企业AI转型',
  url: 'https://www.agentflowx.top/about',
}

const milestones = [
  { year: '2020', title: '公司成立', desc: '华企智能在深圳成立，聚焦企业数字化服务' },
  { year: '2021', title: 'AI转型', desc: '全面转向AI赛道，组建核心技术研发团队' },
  { year: '2022', title: '智能体产品发布', desc: '首款企业级AI智能体定制平台正式上线' },
  { year: '2023', title: '规模化发展', desc: '服务企业客户突破100家，覆盖20+行业' },
  { year: '2024', title: 'GEO业务上线', desc: '推出GEO大模型搜索优化服务，引领行业' },
  { year: '2025', title: '生态布局', desc: '构建AI数字员工生态体系，累计服务200+企业' },
]

const cultures = [
  {
    icon: Lightbulb,
    title: '创新驱动',
    desc: '持续探索AI前沿技术，将最新研究成果转化为可落地的商业解决方案。',
  },
  {
    icon: Heart,
    title: '客户至上',
    desc: '深入理解客户业务需求，以结果为导向，交付超越预期的价值。',
  },
  {
    icon: Users,
    title: '协作共赢',
    desc: '倡导开放协作的企业文化，与客户、伙伴共同成长，共享AI时代红利。',
  },
  {
    icon: TrendingUp,
    title: '追求卓越',
    desc: '以高标准要求每一项交付，不断优化产品和服务，追求极致的用户体验。',
  },
]

const teamValues = [
  { icon: Award, label: '60+ 技术专家', desc: 'AI算法、产品、工程全方位人才储备' },
  { icon: Users, label: '200+ 企业客户', desc: '涵盖金融、电商、教育、医疗等众多行业' },
  { icon: Rocket, label: '500+ 项目交付', desc: '丰富的AI项目落地经验与成功案例' },
  { icon: Target, label: '99% 客户满意度', desc: '以客户口碑驱动持续增长' },
]

export default function About() {
  return (
    <>
      <SEO {...pageSEO} />
      <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-primary-500/8 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-1/3 w-60 h-60 bg-primary-600/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            关于<span className="gradient-text">华企智能</span>
          </h1>
          <p className="text-lg text-dark-300 max-w-2xl mx-auto leading-relaxed">
            我们是一家专注于AI技术应用的创新科技企业，致力于通过人工智能技术帮助企业实现数字化、智能化转型。
          </p>
        </div>
      </section>

      {/* Company Intro */}
      <section className="py-24 bg-dark-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">用AI重新定义企业效率</h2>
              <div className="space-y-4 text-dark-300 leading-relaxed">
                <p>
                  华企智能成立于2020年，总部位于中国深圳南山科技园。公司以"让AI赋能每一家企业"为使命，汇聚了一批来自顶级科技企业和研究机构的AI技术专家。
                </p>
                <p>
                  经过多年的技术积累和产品打磨，我们已形成以AI智能体定制、GEO搜索优化、AI数字员工为核心的三大业务板块，累计服务超过200家各行业企业客户。
                </p>
                <p>
                  我们相信，AI不是替代人类，而是增强人类的能力。通过将前沿的AI技术转化为实用的商业工具，我们帮助企业在降低成本的同时提升效率，在激烈的市场竞争中赢得先机。
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {teamValues.map((item) => (
                <div key={item.label} className="glass-card p-6 text-center">
                  <item.icon className="w-8 h-8 text-primary-400 mx-auto mb-3" />
                  <div className="text-lg font-bold gradient-text mb-1">{item.label}</div>
                  <p className="text-dark-400 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">发展历程</h2>
            <p className="text-dark-400 text-lg">从起步到引领，我们稳步前行</p>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500/50 via-primary-500/20 to-transparent" />

            <div className="space-y-12">
              {milestones.map((item, idx) => (
                <div
                  key={item.year}
                  className={`relative flex items-start gap-8 ${
                    idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 lg:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary-500 shadow-lg shadow-primary-500/50 mt-1.5" />

                  {/* Content */}
                  <div className={`ml-12 lg:ml-0 lg:w-[calc(50%-2rem)] ${idx % 2 === 0 ? 'lg:text-right lg:pr-8' : 'lg:text-left lg:pl-8'}`}>
                    <div className="glass-card p-6">
                      <span className="text-primary-400 font-bold text-sm">{item.year}</span>
                      <h3 className="text-white font-semibold text-lg mt-1 mb-2">{item.title}</h3>
                      <p className="text-dark-400 text-sm">{item.desc}</p>
                    </div>
                  </div>

                  {/* Spacer for the other side */}
                  <div className="hidden lg:block lg:w-[calc(50%-2rem)]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-24 bg-dark-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">企业文化</h2>
            <p className="text-dark-400 text-lg">核心价值观驱动持续创新</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cultures.map((item) => (
              <div key={item.title} className="glass-card p-8 text-center hover:-translate-y-1 transition-transform">
                <div className="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center mx-auto mb-5">
                  <item.icon className="w-7 h-7 text-primary-400" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-3">{item.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
    </>
  )
}
