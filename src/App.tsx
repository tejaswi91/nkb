import { useMemo, useState } from 'react'
import { Navigate, NavLink, Route, Routes, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  BellRing,
  BriefcaseBusiness,
  CalendarCheck2,
  Check,
  ChevronRight,
  CircleDollarSign,
  CreditCard,
  Gauge,
  Globe,
  LayoutPanelTop,
  Mail,
  MessageCircle,
  MessageSquareText,
  MoreHorizontal,
  Phone,
  Plus,
  Rocket,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
  X,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { siteConfig } from './config/site'

const revenueData = [
  { name: 'Jan', revenue: 28, target: 20 },
  { name: 'Feb', revenue: 31, target: 24 },
  { name: 'Mar', revenue: 42, target: 30 },
  { name: 'Apr', revenue: 44, target: 33 },
  { name: 'May', revenue: 49, target: 38 },
  { name: 'Jun', revenue: 62, target: 48 },
]

const subscriptionsData = [
  { name: 'Launch', value: 42 },
  { name: 'Growth', value: 31 },
  { name: 'Scale', value: 17 },
  { name: 'Enterprise', value: 10 },
]

const engagementData = [
  { name: 'Paid', value: 65 },
  { name: 'SEO', value: 52 },
  { name: 'Email', value: 76 },
  { name: 'Social', value: 80 },
]

const serviceIcons: Record<string, typeof Rocket> = {
  Rocket,
  Sparkles,
  Workflow,
  BarChart3,
  LayoutPanelTop,
  ShieldCheck,
}

function LogoMark() {
  return (
    <img className="brand-mark" src="/NKB-Photoroom.png" alt="NKB Innovation" />
  )
}

function Header() {
  return (
    <header className="site-header">
      <div className="container nav-row">
        <NavLink to="/" className="brand-wrap" aria-label="Go to home">
          <LogoMark />
          <div className="brand-copy">
            <span>{siteConfig.company.name}</span>
            <small>{siteConfig.company.tagline}</small>
          </div>
        </NavLink>

        <nav className="main-nav" aria-label="Main navigation">
          {siteConfig.nav.map((item) => (
            <a key={item.label} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href="mailto:nkbinnovation@gmail.com" className="text-link">
            Contact
          </a>
          <NavLink to="/portal" className="button button-primary">
            Client portal
          </NavLink>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="brand-wrap footer-brand">
            <LogoMark />
            <div className="brand-copy">
              <span>{siteConfig.company.name}</span>
              <small>{siteConfig.company.tagline}</small>
            </div>
          </div>
          <p className="meta-copy">
            Growth systems for modern brands ready to convert attention into durable revenue.
          </p>
        </div>

        <div>
          <h3>Explore</h3>
          <ul className="footer-list">
            <li><a href="/#services">Services</a></li>
            <li><a href="/#work">Case studies</a></li>
            <li><a href="/pricing">Pricing</a></li>
            <li><a href="/contact">Consultation</a></li>
          </ul>
        </div>

        <div>
          <h3>Contact</h3>
          <ul className="footer-list footer-contact">
            <li><Mail size={16} /> {siteConfig.company.email}</li>
            <li><Phone size={16} /> {siteConfig.company.phone}</li>
            <li><Globe size={16} /> {siteConfig.company.location}</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

function FaqChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([
    { role: 'assistant', text: `Hi! I can help with NKB’s services, plans, and how to get in touch. What would you like to know?` },
  ])

  function getAnswer(value: string) {
    const text = value.toLowerCase()

    if (/price|plan|cost|subscription|pricing/.test(text)) {
      return `Our plans are Launch (${siteConfig.plans[0].price}${siteConfig.plans[0].cadence}), Growth (${siteConfig.plans[1].price}${siteConfig.plans[1].cadence}), and Scale (${siteConfig.plans[2].price}${siteConfig.plans[2].cadence}). Visit the Pricing section to compare what’s included.`
    }

    if (/service|offer|help|do you|what can/.test(text)) {
      return `We help with ${siteConfig.services.map((service) => service.title).join(', ')}. Tell us what you’re working on and we’ll point you in the right direction.`
    }

    if (/contact|email|call|consult|talk|book/.test(text)) {
      return `You can reach our team at ${siteConfig.company.email} or request a consultation from the Contact page.`
    }

    if (/where|location|based/.test(text)) {
      return `NKB Innovation is based in ${siteConfig.company.location}.`
    }

    if (/who|about|nkb|company/.test(text)) {
      return `${siteConfig.company.name}: ${siteConfig.company.tagline} We build growth systems for modern brands.`
    }

    return `I can help with our services, plans, and contact details. For anything else, please reach our team at ${siteConfig.company.email}.`
  }

  function submitQuestion(value: string) {
    const trimmedQuestion = value.trim()
    if (!trimmedQuestion) return

    setMessages((currentMessages) => [
      ...currentMessages,
      { role: 'user', text: trimmedQuestion },
      { role: 'assistant', text: getAnswer(trimmedQuestion) },
    ])
    setQuestion('')
  }

  return (
    <div className="faq-chatbot">
      {isOpen ? (
        <section className="faq-chat-panel" role="dialog" aria-label="NKB FAQ chatbot">
          <header className="faq-chat-header">
            <div className="faq-chat-avatar">N</div>
            <div>
              <strong>NKB Assistant</strong>
              <span><i /> Here to help</span>
            </div>
            <button type="button" className="faq-chat-close" onClick={() => setIsOpen(false)} aria-label="Close chat">
              <X size={18} />
            </button>
          </header>

          <div className="faq-chat-messages" aria-live="polite">
            {messages.map((message, index) => (
              <p key={`${message.role}-${index}`} className={`faq-chat-message ${message.role}`}>
                {message.text}
              </p>
            ))}
          </div>

          {messages.length === 1 ? (
            <div className="faq-chat-prompts">
              {['What services do you offer?', 'What are your plans?', 'How can I contact you?'].map((prompt) => (
                <button key={prompt} type="button" onClick={() => submitQuestion(prompt)}>
                  {prompt}
                </button>
              ))}
            </div>
          ) : null}

          <form
            className="faq-chat-form"
            onSubmit={(event) => {
              event.preventDefault()
              submitQuestion(question)
            }}
          >
            <input
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask us a question..."
              aria-label="Ask NKB a question"
            />
            <button type="submit" aria-label="Send question" disabled={!question.trim()}>
              <Send size={17} />
            </button>
          </form>
        </section>
      ) : null}

      <button
        type="button"
        className="faq-chat-toggle"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close chat' : 'Open NKB chatbot'}
      >
        {isOpen ? <X size={23} /> : <MessageCircle size={23} />}
        {!isOpen ? <span>Chat with us</span> : null}
      </button>
    </div>
  )
}

function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="hero-content"
          >
            <span className="eyebrow">Growth strategy studio</span>
            <h1>
              Turn attention into <span>durable growth</span>.
            </h1>
            <p className="lede">
              NKB Innovation designs the systems, creative, and conversion engines that help ambitious brands outpace market noise and compound revenue.
            </p>
            <div className="hero-actions">
              <a href="/pricing" className="button button-primary large-btn">
                View plans <ArrowRight size={18} />
              </a>
              <a href="/contact" className="button button-ghost large-btn">
                Book a consultation
              </a>
            </div>
            <div className="metric-row">
              {siteConfig.heroMetrics.map((metric) => (
                <div key={metric.label} className="metric-box">
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="hero-visual"
          >
            <div className="visual-panel glass-panel">
              <div className="panel-header">
                <span className="dot green" />
                <span className="dot amber" />
                <span className="dot purple" />
              </div>

              <div className="visual-stats">
                <div className="mini-stat">
                  <span>Revenue</span>
                  <strong>₹2.4M</strong>
                </div>
                <div className="mini-stat accent">
                  <span>Conversion</span>
                  <strong>+31.8%</strong>
                </div>
              </div>

              <div className="chart-box">
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="5%" stopColor="#5eead4" stopOpacity={0.7} />
                        <stop offset="95%" stopColor="#5eead4" stopOpacity={0.04} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(148, 163, 184, 0.12)" vertical={false} />
                    <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} hide />
                    <Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="#5eead4" strokeWidth={3} fill="url(#revenueFill)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="partners-strip">
        <div className="container partners-grid">
          <span>VANTA</span>
          <span>PIPELINE</span>
          <span>NEXA</span>
          <span>RSX</span>
          <span>DRIFT</span>
        </div>
      </div>

      <section className="section-block" id="services">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What we build</span>
            <h2>Full-funnel systems for modern growth teams.</h2>
          </div>

          <div className="service-grid">
            {siteConfig.services.map((service) => {
              const Icon = serviceIcons[service.icon] ?? Rocket
              return (
                <motion.article key={service.title} className="service-card glass-panel" whileHover={{ y: -4 }}>
                  <div className="icon-badge"><Icon size={18} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-block feature-band">
        <div className="container feature-split">
          <div>
            <span className="eyebrow">Performance engine</span>
            <h2>Strategy, delivery, and measurement in one operating rhythm.</h2>
            <ul className="check-list">
              <li><Check size={16} /> Channel planning with quarterly sprint priorities</li>
              <li><Check size={16} /> Creative testing frameworks tied to conversion outcomes</li>
              <li><Check size={16} /> Tracking architecture and attribution clarity for decision makers</li>
            </ul>
          </div>

          <div className="glass-panel insight-box">
            <div className="insight-row">
              <div>
                <span className="muted-label">Qualified pipeline</span>
                <strong>+196%</strong>
              </div>
              <TrendingUp size={28} />
            </div>
            <div className="mini-chart">
              <ResponsiveContainer width="100%" height={140}>
                <BarChart data={engagementData}>
                  <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
                  <YAxis hide />
                  <Tooltip />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]} fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block" id="work">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Selected work</span>
            <h2>Case studies built to scale commercial impact.</h2>
          </div>

          <div className="case-grid">
            {siteConfig.caseStudies.map((caseStudy, index) => (
              <article key={caseStudy.name} className="case-card glass-panel">
                <span className="case-tag">{caseStudy.category}</span>
                <h3>{caseStudy.name}</h3>
                <p>{caseStudy.summary}</p>
                <div className="case-metric">
                  <strong>{caseStudy.result}</strong>
                  <span>Outcome</span>
                </div>
                <div className={`case-glow glow-${index + 1}`} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block pricing-section">
        <div className="container">
          <div className="section-head narrow">
            <span className="eyebrow">Simple pricing</span>
            <h2>Flexible subscriptions for growth stage teams.</h2>
          </div>

          <div className="plans-grid">
            {siteConfig.plans.map((plan) => (
              <article key={plan.name} className={`plan-card ${plan.highlight ? 'featured' : ''}`}>
                <div className="plan-topbar">
                  <span>{plan.name}</span>
                  {plan.highlight ? <span className="pill">Most popular</span> : null}
                </div>
                <div className="plan-price">
                  <strong>{plan.price}</strong>
                  <em>{plan.cadence}</em>
                </div>
                <p>{plan.description}</p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}><Check size={16} /> {feature}</li>
                  ))}
                </ul>
                <a href={`/contact?plan=${encodeURIComponent(plan.name)}`} className={`button ${plan.highlight ? 'button-primary' : 'button-ghost'} full-width`}>
                  Choose {plan.name}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block testimonial-section">
        <div className="container">
          <div className="section-head narrow">
            <span className="eyebrow">Client feedback</span>
            <h2>Trusted by teams navigating rapid growth.</h2>
          </div>

          <div className="testimonial-grid">
            {siteConfig.testimonials.map((item) => (
              <blockquote key={item.author} className="testimonial-card glass-panel">
                <div className="quote-mark">“</div>
                <p>{item.quote}</p>
                <footer>
                  <strong>{item.author}</strong>
                  <span>{item.title}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-panel glass-panel">
          <div>
            <span className="eyebrow">Ready to grow?</span>
            <h2>Build a more intelligent growth engine.</h2>
          </div>
          <a href="/contact" className="button button-primary">
            Book a strategy call <ChevronRight size={18} />
          </a>
        </div>
      </section>
    </>
  )
}

function PortalPage() {
  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar glass-panel">
        <div className="dashboard-brand">
          <LogoMark />
          <div>
            <strong>Client portal</strong>
            <span>NKB account</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <a className="active" href="#overview"><Gauge size={16} /> Overview</a>
          <a href="#subscriptions"><BriefcaseBusiness size={16} /> Subscriptions</a>
          <a href="#billing"><CreditCard size={16} /> Billing</a>
          <a href="#projects"><Rocket size={16} /> Projects</a>
          <NavLink to="/chat-history"><MessageSquareText size={16} /> Support</NavLink>
        </nav>
      </aside>

      <main className="dashboard-main">
        <div className="dashboard-topbar">
          <div>
            <span className="eyebrow">Welcome back</span>
            <h2>Growth dashboard</h2>
          </div>
          <div className="widget-actions">
            <button type="button" className="icon-pill"><BellRing size={16} /></button>
            <button type="button" className="button button-primary">Upgrade plan</button>
          </div>
        </div>

        <div className="stats-grid">
          <div className="mini-panel glass-panel">
            <span>Active subscription</span>
            <strong>Growth</strong>
            <small>Renews Aug 15</small>
          </div>
          <div className="mini-panel glass-panel">
            <span>Qualified leads</span>
            <strong>1,482</strong>
            <small>+18.2% vs last month</small>
          </div>
          <div className="mini-panel glass-panel">
            <span>Pipeline value</span>
            <strong>₹216k</strong>
            <small>Forecast confidence 92%</small>
          </div>
        </div>

        <div className="panel-grid two-col">
          <div className="glass-panel panel-block">
            <div className="panel-header-row">
              <h3>Campaign performance</h3>
              <span className="soft-pill">Live</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="portalFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.06} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" fill="url(#portalFill)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-panel panel-block">
            <div className="panel-header-row">
              <h3>Subscriptions</h3>
              <a href="/pricing" className="text-link">Manage</a>
            </div>
            <ul className="subscription-list">
              <li>
                <div>
                  <strong>Growth</strong>
                  <span>Monthly recurring</span>
                </div>
                <span className="status active">Active</span>
              </li>
              <li>
                <div>
                  <strong>SEO Sprint</strong>
                  <span>Next billing in 12 days</span>
                </div>
                <span className="status warning">Scheduled</span>
              </li>
              <li>
                <div>
                  <strong>Brand Refresh</strong>
                  <span>Completed</span>
                </div>
                <span className="status neutral">Archived</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="panel-grid two-col bottom-grid">
          <div className="glass-panel panel-block">
            <div className="panel-header-row">
              <h3>Billing timeline</h3>
              <span className="muted-label">Last 6 months</span>
            </div>
            <div className="billing-table">
              <div className="table-row header-row">
                <span>Invoice</span>
                <span>Date</span>
                <span>Status</span>
                <span>Amount</span>
              </div>
              <div className="table-row">
                <span>INV-4812</span>
                <span>May 15</span>
                <span className="status active">Paid</span>
                <span>₹3,400</span>
              </div>
              <div className="table-row">
                <span>INV-4725</span>
                <span>Apr 15</span>
                <span className="status active">Paid</span>
                <span>₹3,400</span>
              </div>
              <div className="table-row">
                <span>INV-4632</span>
                <span>Mar 15</span>
                <span className="status active">Paid</span>
                <span>₹3,400</span>
              </div>
            </div>
          </div>

          <div className="glass-panel panel-block">
            <div className="panel-header-row">
              <h3>Recent support</h3>
              <MessageSquareText size={18} />
            </div>
            <ul className="ticket-list">
              <li>
                <strong>Creative review</strong>
                <span>Assigned to design team • 2 days ago</span>
              </li>
              <li>
                <strong>SEO sprint status</strong>
                <span>Awaiting approval • Today</span>
              </li>
              <li>
                <strong>Budget adjustment request</strong>
                <span>Escalated • 4 days ago</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}

const chatHistory = [
  {
    id: 1,
    title: 'Campaign performance review',
    preview: 'The conversion lift is strongest on...',
    time: '10:24 AM',
    date: 'Today',
    unread: true,
    messages: [
      { role: 'assistant', text: 'Here is the latest campaign performance summary. Qualified leads increased 18.2% this month, with paid search as the strongest channel.', time: '10:18 AM' },
      { role: 'user', text: 'Can you compare the performance of our top two campaigns?', time: '10:21 AM' },
      { role: 'assistant', text: 'Spring Launch has a 4.8% conversion rate and 3.2x ROAS. Growth Retargeting has a 5.6% conversion rate and 3.8x ROAS, making it the stronger performer.', time: '10:24 AM' },
    ],
  },
  {
    id: 2,
    title: 'SEO sprint planning',
    preview: 'Three pages are ready for approval.',
    time: 'Yesterday',
    date: 'Yesterday',
    unread: false,
    messages: [
      { role: 'assistant', text: 'The SEO sprint has reached its planning milestone. We have keyword briefs for three priority pages ready for your review.', time: '4:32 PM' },
      { role: 'user', text: 'Please prioritize the bottom-of-funnel pages.', time: '4:35 PM' },
      { role: 'assistant', text: 'Done. I moved service comparison and pricing intent pages to the top of the review queue.', time: '4:38 PM' },
    ],
  },
  {
    id: 3,
    title: 'Brand refresh feedback',
    preview: 'The final logo set is available...',
    time: 'Aug 8',
    date: 'Previous 7 days',
    unread: false,
    messages: [
      { role: 'assistant', text: 'The final brand refresh assets are ready for review, including the logo set, color palette, and core usage guidelines.', time: '2:10 PM' },
      { role: 'user', text: 'The warmer accent feels right. Can we see it in the landing page mockup?', time: '2:16 PM' },
      { role: 'assistant', text: 'Absolutely. I will prepare the updated mockup and include both light and dark variants.', time: '2:18 PM' },
    ],
  },
  {
    id: 4,
    title: 'Budget adjustment request',
    preview: 'We recommend shifting 12% toward...',
    time: 'Aug 5',
    date: 'Previous 7 days',
    unread: false,
    messages: [
      { role: 'assistant', text: 'Based on current lead quality, I recommend reallocating 12% of the display budget to paid search.', time: '11:05 AM' },
      { role: 'user', text: 'What impact should we expect?', time: '11:11 AM' },
      { role: 'assistant', text: 'At current trends, this could improve qualified lead volume by 8–10% while reducing cost per lead.', time: '11:14 AM' },
    ],
  },
]

function ChatHistoryPage() {
  const [activeId, setActiveId] = useState(chatHistory[0].id)
  const [query, setQuery] = useState('')
  const filteredChats = useMemo(
    () => chatHistory.filter((chat) => chat.title.toLowerCase().includes(query.toLowerCase()) || chat.preview.toLowerCase().includes(query.toLowerCase())),
    [query],
  )
  const activeChat = chatHistory.find((chat) => chat.id === activeId) ?? filteredChats[0] ?? chatHistory[0]

  return (
    <div className="chat-history-page">
      <div className="chat-history-shell glass-panel">
        <aside className="chat-sidebar">
          <div className="chat-sidebar-top">
            <div>
              <span className="eyebrow">NKB Support</span>
              <h1>Chat history</h1>
            </div>
            <button type="button" className="icon-pill" aria-label="Start new chat">
              <Plus size={18} />
            </button>
          </div>

          <label className="chat-search">
            <Search size={16} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search conversations"
              aria-label="Search conversations"
            />
          </label>

          <div className="chat-list">
            {filteredChats.map((chat) => (
              <button
                type="button"
                key={chat.id}
                className={`chat-list-item ${chat.id === activeChat.id ? 'active' : ''}`}
                onClick={() => setActiveId(chat.id)}
              >
                <div className="chat-list-heading">
                  <strong>{chat.title}</strong>
                  {chat.unread && <span className="chat-unread" aria-label="Unread" />}
                </div>
                <p>{chat.preview}</p>
                <time>{chat.time}</time>
              </button>
            ))}
            {filteredChats.length === 0 && (
              <div className="chat-empty">No conversations found.</div>
            )}
          </div>
        </aside>

        <section className="chat-conversation" aria-label={`Conversation: ${activeChat.title}`}>
          <header className="chat-conversation-header">
            <div className="chat-avatar">N</div>
            <div>
              <strong>{activeChat.title}</strong>
              <span><i /> NKB team</span>
            </div>
            <button type="button" className="icon-pill" aria-label="Conversation options">
              <MoreHorizontal size={18} />
            </button>
          </header>

          <div className="chat-messages">
            <div className="chat-date">{activeChat.date}</div>
            {activeChat.messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`chat-message ${message.role}`}>
                {message.role === 'assistant' && <div className="message-avatar">N</div>}
                <div className="message-stack">
                  <div className="message-bubble">{message.text}</div>
                  <time>{message.time}</time>
                </div>
              </div>
            ))}
          </div>

          <form className="chat-composer" onSubmit={(event) => event.preventDefault()}>
            <input type="text" placeholder="Write a message..." aria-label="Write a message" />
            <button type="submit" className="chat-send" aria-label="Send message">
              <Send size={18} />
            </button>
          </form>
        </section>
      </div>
    </div>
  )
}

function AdminPage() {
  return (
    <div className="dashboard-shell admin-shell">
      <aside className="dashboard-sidebar glass-panel admin-sidebar">
        <div className="dashboard-brand">
          <LogoMark />
          <div>
            <strong>Admin</strong>
            <span>Operations center</span>
          </div>
        </div>

        <nav className="sidebar-nav admin-nav">
          <a className="active" href="#overview"><LayoutPanelTop size={16} /> Overview</a>
          <a href="#customers"><Users size={16} /> Customers</a>
          <a href="#revenue"><CircleDollarSign size={16} /> Revenue</a>
          <a href="#projects"><BriefcaseBusiness size={16} /> Projects</a>
          <a href="#support"><CalendarCheck2 size={16} /> Support</a>
        </nav>
      </aside>

      <main className="dashboard-main admin-main">
        <div className="dashboard-topbar">
          <div>
            <span className="eyebrow">Performance overview</span>
            <h2>Revenue intelligence</h2>
          </div>
          <div className="widget-actions">
            <button type="button" className="button button-ghost">Export report</button>
            <button type="button" className="button button-primary">Create client</button>
          </div>
        </div>

        <div className="stats-grid admin-stats">
          <div className="mini-panel glass-panel">
            <span>MRR</span>
            <strong>₹148.2k</strong>
            <small>+12.4% MoM</small>
          </div>
          <div className="mini-panel glass-panel">
            <span>Active clients</span>
            <strong>286</strong>
            <small>+18 new this month</small>
          </div>
          <div className="mini-panel glass-panel">
            <span>Churn risk</span>
            <strong>4.2%</strong>
            <small>Down from 6.1%</small>
          </div>
          <div className="mini-panel glass-panel">
            <span>Avg. LTV</span>
            <strong>₹17.4k</strong>
            <small>+9.8% QoQ</small>
          </div>
        </div>

        <div className="panel-grid two-col">
          <div className="glass-panel panel-block">
            <div className="panel-header-row">
              <h3>Revenue trend</h3>
              <span className="soft-pill">Forecast</span>
            </div>
            <ResponsiveContainer width="100%" height={230}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="adminRevenue" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#5eead4" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#5eead4" stopOpacity={0.06} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip />
                <Area type="monotone" dataKey="target" stroke="#5eead4" strokeOpacity={0.6} fill="none" strokeWidth={2} />
                <Area type="monotone" dataKey="revenue" stroke="#5eead4" fill="url(#adminRevenue)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-panel panel-block">
            <div className="panel-header-row">
              <h3>Subscription mix</h3>
              <span className="muted-label">Current book</span>
            </div>
            <ResponsiveContainer width="100%" height={230}>
              <BarChart data={subscriptionsData} layout="vertical" margin={{ left: 12 }}>
                <CartesianGrid stroke="rgba(148,163,184,0.12)" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="value" radius={[0, 10, 10, 0]} fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel panel-block accounts-panel">
          <div className="panel-header-row">
            <h3>Customer accounts</h3>
            <button type="button" className="button button-ghost">View all</button>
          </div>

          <div className="billing-table">
            <div className="table-row header-row">
              <span>Customer</span>
              <span>Plan</span>
              <span>Status</span>
              <span>Revenue</span>
            </div>
            <div className="table-row">
              <span>Astra Labs</span>
              <span>Growth</span>
              <span className="status active">Active</span>
              <span>₹18,400</span>
            </div>
            <div className="table-row">
              <span>Northstar Commerce</span>
              <span>Scale</span>
              <span className="status warning">Pending</span>
              <span>₹24,600</span>
            </div>
            <div className="table-row">
              <span>Nova Health</span>
              <span>Launch</span>
              <span className="status active">Active</span>
              <span>₹8,200</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function ContactPage() {
  const [searchParams] = useSearchParams()
  const selectedPlan = searchParams.get('plan')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '')
    const company = String(form.get('company') ?? '')
    const email = String(form.get('email') ?? '')
    const budget = String(form.get('budget') ?? '')
    const goals = String(form.get('goals') ?? '')
    const subject = encodeURIComponent(`Consultation request${selectedPlan ? ` - ${selectedPlan} plan` : ''}`)
    const body = encodeURIComponent([
      `Name: ${name}`,
      `Company: ${company}`,
      `Email: ${email}`,
      `Budget: ${budget}`,
      selectedPlan ? `Selected plan: ${selectedPlan}` : '',
      '',
      'Project goals:',
      goals,
    ].filter(Boolean).join('\n'))

    setSubmitted(true)
    window.location.href = `mailto:${siteConfig.company.email}?subject=${subject}&body=${body}`
  }

  return (
    <div className="container contact-page">
      <div className="section-head narrow">
        <span className="eyebrow">Let’s talk growth</span>
        <h2>Build the next chapter of your acquisition engine.</h2>
        {selectedPlan ? <p className="lede">You selected the <strong>{selectedPlan}</strong> plan.</p> : null}
      </div>

      <div className="contact-grid">
        <div className="glass-panel contact-info">
          <h3>Speak with our team</h3>
          <div className="contact-list">
            <div><Mail size={18} /> {siteConfig.company.email}</div>
            <div><Phone size={18} /> {siteConfig.company.phone}</div>
            <div><Globe size={18} /> {siteConfig.company.location}</div>
          </div>
        </div>

        <form className="glass-panel contact-form" onSubmit={handleSubmit}>
          <div className="input-row">
            <label>
              Full name
              <input name="name" type="text" required defaultValue="Taylor Morgan" />
            </label>
            <label>
              Company
              <input name="company" type="text" required defaultValue="Aster Labs" />
            </label>
          </div>
          <div className="input-row">
            <label>
              Email
              <input name="email" type="email" required defaultValue="taylor@asterlabs.com" />
            </label>
            <label>
              Budget range
              <select name="budget" defaultValue={selectedPlan === 'Launch' ? '3k-5k' : selectedPlan === 'Scale' ? '10k+' : '5k-10k'}>
                <option value="3k-5k">₹3k–₹5k</option>
                <option value="5k-10k">₹5k–₹10k</option>
                <option value="10k+">₹10k+</option>
              </select>
            </label>
          </div>
          <label>
            Project goals
            <textarea name="goals" required defaultValue={`We are interested in the ${selectedPlan ?? 'NKB'} plan and need a stronger acquisition engine for demand generation and a sharper creative system.`} rows={5} />
          </label>
          <button type="submit" className="button button-primary full-width">
            {submitted ? 'Opening email…' : 'Request consultation'}
          </button>
        </form>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pricing" element={<HomePage />} />
          <Route path="/portal" element={<PortalPage />} />
          <Route path="/chat-history" element={<ChatHistoryPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <FaqChatbot />
    </div>
  )
}

export default App
