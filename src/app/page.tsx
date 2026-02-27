'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Zap, Users, TrendingUp, Bot, Layers } from 'lucide-react';

const stats = [
  { value: '500+', label: 'AI Agents Deployed' },
  { value: '3x', label: 'Average ROI Increase' },
  { value: '50+', label: 'Enterprise Clients' },
  { value: '99.9%', label: 'Uptime Guaranteed' },
];

const services = [
  {
    icon: Layers,
    title: 'Agentic Workflow Design',
    description: 'Custom multi-agent systems that automate complex business processes end-to-end.',
    color: '#00D4FF',
    href: '/services/agentic-workflow-design',
  },
  {
    icon: Bot,
    title: 'AI Sales Development',
    description: 'Autonomous AI agents that prospect, qualify, and engage leads 24/7.',
    color: '#7B2FFF',
    href: '/services/ai-sales-development',
  },
  {
    icon: TrendingUp,
    title: 'Marketing Automation',
    description: 'Intelligent campaigns that adapt in real-time to maximize engagement and conversions.',
    color: '#0066FF',
    href: '/services/marketing-automation',
  },
  {
    icon: Users,
    title: 'Lead Generation',
    description: 'AI-powered prospecting that identifies and nurtures high-quality leads.',
    color: '#00FFD1',
    href: '/services/lead-generation',
  },
];

const process = [
  {
    step: '01',
    title: 'Discovery & Strategy',
    description: 'We analyze your business processes and identify opportunities for AI automation.',
  },
  {
    step: '02',
    title: 'Agent Design',
    description: 'Our team designs custom multi-agent architectures tailored to your specific needs.',
  },
  {
    step: '03',
    title: 'Deployment & Integration',
    description: 'We seamlessly integrate agents into your existing tech stack with full security.',
  },
  {
    step: '04',
    title: 'Continuous Optimization',
    description: 'Agents learn and improve over time, delivering compounding value to your business.',
  },
];

const testimonials = [
  {
    quote: "Netwit's AI agents transformed our sales process. We saw a 300% increase in qualified leads within 3 months.",
    author: 'Sarah Chen',
    role: 'VP of Sales, TechCorp',
  },
  {
    quote: "The automation capabilities are incredible. Our team now focuses on high-value tasks while AI handles the rest.",
    author: 'Michael Rodriguez',
    role: 'CEO, GrowthStartup',
  },
  {
    quote: "Best investment we've made. The ROI was evident within the first month of deployment.",
    author: 'David Park',
    role: 'COO, EnterpriseCo',
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-badge"
          >
            <Zap size={16} />
            AI-Powered Automation
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hero-title"
          >
            Autonomous AI Agents for{' '}
            <span className="highlight">Your Business</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hero-subtitle"
          >
            Deploy intelligent multi-agent systems that autonomously handle your sales, marketing, and operations — 24/7. Scale faster with AI that works as hard as you do.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hero-buttons"
          >
            <Link href="/contact" className="btn btn-primary btn-lg">
              Start Automating <ArrowRight size={20} />
            </Link>
            <Link href="/how-it-works" className="btn btn-outline btn-lg">
              See How It Works
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="hero-stats"
          >
            {stats.map((stat, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div className="hero-stat-value">{stat.value}</div>
                <div className="hero-stat-label">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section style={{ padding: '120px 0' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              AI Solutions That <span className="gradient-text">Drive Results</span>
            </h2>
            <p className="section-subtitle">
              Comprehensive automation solutions designed to transform every aspect of your business operations.
            </p>
          </div>
          <div className="grid-2" style={{ gap: '24px' }}>
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  background: '#080E1C',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '20px',
                  padding: '40px',
                  transition: 'all 0.3s ease',
                }}
                className="card"
              >
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  background: `${service.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px',
                }}>
                  <service.icon size={32} style={{ color: service.color }} />
                </div>
                <h3 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '12px', color: '#fff' }}>
                  {service.title}
                </h3>
                <p style={{ fontSize: '16px', color: '#94A3B8', lineHeight: 1.7, marginBottom: '24px' }}>
                  {service.description}
                </p>
                <Link href={service.href} style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: service.color,
                  fontWeight: 600,
                  fontSize: '15px',
                }}>
                  Learn more <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section style={{ padding: '120px 0', background: '#080E1C' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              How <span className="gradient-text">It Works</span>
            </h2>
            <p className="section-subtitle">
              A proven 4-step process to transform your business with autonomous AI agents.
            </p>
          </div>
          <div className="grid-4">
            {process.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ position: 'relative' }}
              >
                <div style={{
                  fontSize: '64px',
                  fontWeight: 800,
                  fontFamily: "'Syne', sans-serif",
                  color: 'rgba(0, 212, 255, 0.1)',
                  lineHeight: 1,
                  marginBottom: '16px',
                }}>
                  {item.step}
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px', color: '#fff' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '14px', color: '#94A3B8', lineHeight: 1.7 }}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={{ padding: '120px 0' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Trusted by <span className="gradient-text">Industry Leaders</span>
            </h2>
            <p className="section-subtitle">
              See what our clients have to say about their experience with Netwit.
            </p>
          </div>
          <div className="grid-3">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  background: '#080E1C',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '20px',
                  padding: '32px',
                }}
              >
                <p style={{
                  fontSize: '16px',
                  color: '#94A3B8',
                  lineHeight: 1.8,
                  marginBottom: '24px',
                  fontStyle: 'italic',
                }}>
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div>
                  <div style={{ fontSize: '16px', fontWeight: 600, color: '#fff' }}>
                    {testimonial.author}
                  </div>
                  <div style={{ fontSize: '14px', color: '#64748B' }}>
                    {testimonial.role}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '120px 0', background: '#080E1C' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, marginBottom: '24px' }}>
            Ready to <span className="gradient-text">Transform</span> Your Business?
          </h2>
          <p style={{ fontSize: '18px', color: '#94A3B8', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.7 }}>
            Join hundreds of businesses already leveraging AI to automate their operations and drive growth.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn btn-primary btn-lg">
              Book a Demo <ArrowRight size={20} />
            </Link>
            <Link href="/case-studies" className="btn btn-outline btn-lg">
              View Case Studies
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
