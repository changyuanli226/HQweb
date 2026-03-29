import { Link } from 'react-router-dom'
import {
  Brain,
  Search,
  Users,
  ArrowRight,
  CheckCircle,
  Workflow,
  MessageSquare,
  BarChart3,
  Bot,
  Globe,
  Headphones,
  FileText,
} from 'lucide-react'
import { SEO } from '../components/SEO'

const pageSEO = {
  title: '服务项目 - 华企智能 | AI智能体定制、GEO搜索优化、AI数字员工',
  description: '华企智能提供AI智能体定制开发、GEO大模型搜索优化（面向ChatGPT、文心一言、通义千问、豆包、元宝等）、AI数字员工部署等服务，助力企业AI转型。',
  keywords: 'AI智能体定制,GEO搜索优化,AI数字员工,ChatGPT优化,文心一言优化,AI开发公司',
  url: 'https://www.agentflowx.top/services',
}

const services = [
  {
    icon: Brain,
    title: 'AI智能体定制开发',
    subtitle: '企业专属AI助手',
    desc: '基于大语言模型技术，根据企业具体业务场景定制开发AI智能体。从需求调研、模型微调到部署运维，提供全流程一站式服务。',
    features: [
      '深度业务场景分析与需求调研',
      '大模型微调与知识库构建',
      '多轮对话与上下文理解能力',
      '企业级私有化部署方案',
      '持续模型优化与迭代升级',
    ],
    color: 'from-primary-500 to-blue-600',
  },
  {
    icon: Search,
    title: 'GEO大模型AI搜索优化',
    subtitle: '抢占AI搜索流量',
    desc: '面向ChatGPT、文心一言、通义千问、豆包、元宝等AI搜索引擎的优化服务，提升品牌在生成式搜索中的内容引用率和推荐排名。',
    features: [
      'AI搜索引擎收录与排名优化',
      '结构化内容与知识图谱构建',
      '品牌声量监控与竞争分析',
      'AI引用率提升策略制定',
      '定期报告与策略迭代',
    ],
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: Users,
    title: 'AI数字员工',
    subtitle: '7×24小时在线 workforce',
    desc: '为企业部署全天候在线的AI数字员工，覆盖智能客服、营销助手、数据分析、内容生成等多个岗位，显著降低人力成本。',
    features: [
      '智能客服（多渠道接入）',
      '营销文案与内容自动生成',
      '数据报表自动分析生成',
      '企业知识问答助手',
      '多角色协同工作流配置',
    ],
    color: 'from-emerald-500 to-teal-600',
  },
]

const process = [
  { step: '01', icon: MessageSquare, title: '需求沟通', desc: '深入了解企业业务场景与痛点需求' },
  { step: '02', icon: Workflow, title: '方案设计', desc: '量身定制AI解决方案与技术架构' },
  { step: '03', icon: Bot, title: '开发部署', desc: '敏捷开发、测试、上线一体化交付' },
  { step: '04', icon: BarChart3, title: '持续优化', desc: '数据驱动的模型调优与功能迭代' },
]

const useCases = [
  { icon: Headphones, industry: '电商零售', desc: 'AI客服自动应答、商品推荐、用户画像分析，提升转化率30%+' },
  { icon: FileText, industry: '金融保险', desc: '智能风控、合规审查、理财顾问，降低运营风险与成本' },
  { icon: Globe, industry: '教育培训', desc: '个性化学习推荐、智能答疑、内容生成，提升教学效率' },
  { icon: BarChart3, industry: '医疗健康', desc: '辅助诊断建议、病历智能整理、健康咨询，优化就医体验' },
]

export default function Services() {
  return (
    <>
      <SEO {...pageSEO} />
      <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-primary-500/8 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 w-60 h-60 bg-violet-500/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            产品<span className="gradient-text">服务</span>
          </h1>
          <p className="text-lg text-dark-300 max-w-2xl mx-auto leading-relaxed">
            三大核心AI业务板块，为企业提供从战略咨询到技术落地的全链路智能化解决方案
          </p>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-16 space-y-20">
        {services.map((service, idx) => (
          <section
            key={service.title}
            className={`py-12 ${idx % 2 === 1 ? 'bg-dark-950/50' : ''}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`grid lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div>
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${service.color} bg-opacity-10 border border-white/10 mb-6`}>
                    <service.icon className="w-4 h-4 text-white" />
                    <span className="text-white text-xs font-medium">{service.subtitle}</span>
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-4">{service.title}</h2>
                  <p className="text-dark-300 leading-relaxed mb-6">{service.desc}</p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium transition-colors"
                  >
                    立即咨询
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="glass-card p-8">
                  <h4 className="text-white font-semibold mb-5">服务亮点</h4>
                  <ul className="space-y-3">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                        <span className="text-dark-300 text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        ))}
      </section>

      {/* Process */}
      <section className="py-24 bg-dark-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">服务流程</h2>
            <p className="text-dark-400 text-lg">标准化的交付流程，确保项目高质量落地</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((item) => (
              <div key={item.step} className="glass-card p-8 text-center relative group hover:-translate-y-1 transition-transform">
                <div className="text-5xl font-bold text-white/5 absolute top-4 right-4">{item.step}</div>
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary-500/20 transition-colors">
                    <item.icon className="w-7 h-7 text-primary-400" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-dark-400 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">行业应用</h2>
            <p className="text-dark-400 text-lg">覆盖多行业的AI落地实践</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((item) => (
              <div key={item.industry} className="glass-card p-6 hover:-translate-y-1 transition-transform">
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">{item.industry}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-dark-950/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            找到适合您的AI解决方案
          </h2>
          <p className="text-dark-300 text-lg mb-8">
            我们的AI顾问团队将为您进行免费的业务场景评估，量身定制最优方案
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white gradient-bg hover:opacity-90 transition-all shadow-xl shadow-primary-500/25"
          >
            预约免费咨询
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
    </>
  )
}
