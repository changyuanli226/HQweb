import { useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
} from 'lucide-react'
import { SEO } from '../components/SEO'

const pageSEO = {
  title: '联系我们 - 华企智能 | AI智能体定制开发咨询',
  description: '欢迎联系华企智能，我们提供AI智能体定制开发、GEO搜索优化、AI数字员工部署等服务。咨询热线：400-888-9999，工作日9:00-18:00。',
  keywords: '联系我们,AI咨询,AI智能体定制,商务合作,联系方式',
  url: 'https://www.agentflowx.top/contact',
}

const contactInfo = [
  {
    icon: Phone,
    title: '咨询热线',
    content: '400-888-9999',
    desc: '工作日 9:00-18:00',
  },
  {
    icon: Mail,
    title: '电子邮箱',
    content: 'contact@huaqi.com',
    desc: '24小时内回复',
  },
  {
    icon: MapPin,
    title: '公司地址',
    content: '深圳市南山区粤海街道科技南八路2号豪威科技大厦2401',
    desc: '地铁9号线高新南站B出口',
  },
  {
    icon: Clock,
    title: '工作时间',
    content: '周一至周五',
    desc: '9:00 - 18:00',
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Web3Forms 表单 KEY，替换为你的实际 KEY
  // 访问 https://web3forms.com 获取（免费，无需注册）
  const WEB3FORMS_KEY = '70f97d26-b79a-446d-9bbc-978fafe678e7'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // 构建表单数据
      const formData = new FormData(e.target as HTMLFormElement)
      formData.append('access_key', WEB3FORMS_KEY)
      // 添加主题方便识别
      formData.append('subject', '华企智能网站 - 新的咨询申请')

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })

      const result = await response.json()

      if (result.success) {
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 3000)
        // 重置表单
        setFormData({ name: '', company: '', phone: '', email: '', service: '', message: '' })
      }
    } catch (error) {
      console.error('提交失败:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <SEO {...pageSEO} />
      <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-primary-500/8 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-60 h-60 bg-primary-600/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            联系<span className="gradient-text">我们</span>
          </h1>
          <p className="text-lg text-dark-300 max-w-2xl mx-auto leading-relaxed">
            期待与您携手共创AI赋能的商业未来，获取免费的企业AI解决方案评估
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item) => (
              <div key={item.title} className="glass-card p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-primary-400" />
                </div>
                <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                <p className="text-primary-400 font-medium mb-1">{item.content}</p>
                <p className="text-dark-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Left Info */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-white mb-6">
                让我们开始对话
              </h2>
              <p className="text-dark-300 leading-relaxed mb-8">
                填写右侧表单，我们的AI顾问将在24小时内与您联系，为您提供专业的企业智能化建议。
              </p>

              <div className="space-y-6">
                <div className="glass-card p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">免费咨询</h4>
                      <p className="text-dark-400 text-sm">首次咨询完全免费，我们会对您的业务场景进行专业评估</p>
                    </div>
                  </div>
                </div>

                <div className="glass-card p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">定制方案</h4>
                      <p className="text-dark-400 text-sm">根据您的需求定制专属AI解决方案，并给出详细报价</p>
                    </div>
                  </div>
                </div>

                <div className="glass-card p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                      <Send className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">快速响应</h4>
                      <p className="text-dark-400 text-sm">工作日24小时内回复，紧急需求可拨打热线直接沟通</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-3">
              <div className="glass-card p-8 lg:p-10">
                {submitted ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">提交成功！</h3>
                    <p className="text-dark-400">感谢您的咨询，我们将在24小时内与您联系</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-dark-300 text-sm font-medium mb-2">
                          您的姓名 <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/25 transition-colors text-sm"
                          placeholder="请输入您的姓名"
                        />
                      </div>
                      <div>
                        <label className="block text-dark-300 text-sm font-medium mb-2">
                          公司名称
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/25 transition-colors text-sm"
                          placeholder="请输入公司名称"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-dark-300 text-sm font-medium mb-2">
                          联系电话 <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/25 transition-colors text-sm"
                          placeholder="请输入联系电话"
                        />
                      </div>
                      <div>
                        <label className="block text-dark-300 text-sm font-medium mb-2">
                          电子邮箱
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/25 transition-colors text-sm"
                          placeholder="请输入电子邮箱"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-dark-300 text-sm font-medium mb-2">
                        感兴趣的服务
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-dark-300 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/25 transition-colors text-sm appearance-none cursor-pointer"
                      >
                        <option value="" className="bg-dark-800">请选择服务类型</option>
                        <option value="agent" className="bg-dark-800">AI智能体定制开发</option>
                        <option value="geo" className="bg-dark-800">GEO大模型搜索优化</option>
                        <option value="employee" className="bg-dark-800">AI数字员工</option>
                        <option value="other" className="bg-dark-800">其他 / 定制需求</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-dark-300 text-sm font-medium mb-2">
                        需求描述
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/25 transition-colors text-sm resize-none"
                        placeholder="请简要描述您的业务需求或想要解决的问题..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-8 py-4 rounded-xl text-base font-semibold text-white gradient-bg hover:opacity-90 transition-all shadow-lg shadow-primary-500/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? '提交中...' : '提交咨询'}
                      {!isSubmitting && <Send className="w-5 h-5" />}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-16 bg-dark-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card overflow-hidden">
            <div className="relative h-[400px] bg-dark-800 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-primary-400 mx-auto mb-4" />
                <h3 className="text-white font-semibold text-xl mb-2">华企智能科技有限公司</h3>
                <p className="text-dark-300 mb-4">深圳市南山区粤海街道科技南八路2号豪威科技大厦2401</p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a 
                    href="https://map.baidu.com/search/%E8%B1%90%E5%A8%81%E7%A7%91%E6%8A%80%E5%A4%A7%E5%8E%B3%4022.53109277%2C113.9315417"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base font-semibold text-white gradient-bg hover:opacity-90 transition-all"
                  >
                    百度地图
                  </a>
                  <a 
                    href="https://apis.map.qq.com/uri/v1/marker?marker=coord:22.53109277,113.9315417;title:华企智能;addr:深圳市南山区粤海街道科技南八路2号豪威科技大厦2401&referer=华企智能"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base font-semibold text-dark-300 glass hover:text-white hover:bg-white/10 transition-all"
                  >
                    腾讯地图
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  )
}
