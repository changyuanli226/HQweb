import { Link } from 'react-router-dom'
import {
  Brain,
  Search,
  Users,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Zap,
  Shield,
  Target,
} from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI智能体定制',
    desc: '基于大语言模型，为企业量身打造专属AI智能体，实现业务流程自动化与智能化升级。',
  },
  {
    icon: Search,
    title: 'GEO搜索优化',
    desc: '利用生成式引擎优化技术，提升品牌在AI搜索结果中的曝光率与内容精准度。',
  },
  {
    icon: Users,
    title: 'AI数字员工',
    desc: '部署7×24小时在线的AI数字员工，覆盖客服、营销、数据分析等核心岗位。',
  },
]

const advantages = [
  { icon: Zap, label: '极速交付', desc: '标准项目2周内上线，敏捷开发流程保障效率' },
  { icon: Shield, label: '安全可靠', desc: '企业级数据安全防护，私有化部署可选' },
  { icon: Target, label: '精准定制', desc: '深度调研业务场景，100%贴合企业需求' },
  { icon: Sparkles, label: '持续迭代', desc: 'AI模型持续优化升级，确保技术始终领先' },
]

const stats = [
  { value: '200+', label: '企业客户' },
  { value: '500+', label: 'AI智能体部署' },
  { value: '99.9%', label: '系统可用性' },
  { value: '50+', label: '行业覆盖' },
]

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary-600/8 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl" />
        </div>
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-8">
            <Sparkles className="w-4 h-4 text-primary-400" />
            <span className="text-primary-300 text-sm font-medium">AI驱动商业增长新引擎</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
            让AI成为企业的
            <br />
            <span className="gradient-text">核心竞争力</span>
          </h1>

          <p className="text-lg sm:text-xl text-dark-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            华企智能专注于AI智能体定制开发、GEO搜索优化和AI数字员工部署，
            帮助企业实现智能化转型，释放商业潜能。
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-semibold text-white gradient-bg hover:opacity-90 transition-all shadow-xl shadow-primary-500/25 flex items-center justify-center gap-2"
            >
              立即咨询
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/services"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-semibold text-dark-300 glass hover:text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              了解服务
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-dark-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">核心业务</h2>
            <p className="text-dark-400 text-lg max-w-2xl mx-auto">
              三大AI业务板块，全方位赋能企业数字化升级
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group glass-card p-8 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-500/5"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-6 group-hover:bg-primary-500/20 transition-colors">
                  <feature.icon className="w-7 h-7 text-primary-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-24 lg:py-32 bg-dark-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                为什么选择
                <span className="gradient-text">华企智能</span>
              </h2>
              <p className="text-dark-400 text-lg mb-8 leading-relaxed">
                我们拥有资深AI技术团队和丰富的企业服务经验，致力于为客户提供高效、安全、可定制的AI解决方案。
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium transition-colors"
              >
                了解更多关于我们
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {advantages.map((item) => (
                <div key={item.label} className="glass-card p-6">
                  <item.icon className="w-8 h-8 text-primary-400 mb-4" />
                  <h4 className="text-white font-semibold mb-2">{item.label}</h4>
                  <p className="text-dark-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card p-12 lg:p-16 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl -translate-y-1/2" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                准备好开启AI转型之旅了吗？
              </h2>
              <p className="text-dark-300 text-lg mb-8 max-w-xl mx-auto">
                联系我们的AI顾问团队，获取专属的企业智能化解决方案，免费评估您的业务场景。
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-semibold text-white gradient-bg hover:opacity-90 transition-all shadow-xl shadow-primary-500/25 flex items-center justify-center gap-2"
                >
                  预约免费咨询
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
