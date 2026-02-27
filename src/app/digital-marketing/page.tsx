'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Search, Mail, Share2, PenTool, BarChart3, Zap } from 'lucide-react';

const services = [
  {
    icon: Search,
    title: 'AI-Powered SEO',
    description: 'AI agents analyze thousands of ranking factors in real-time, identifying opportunities and automating optimizations.',
    color: '#00D4FF',
  },
  {
    icon: Mail,
    title: 'Email Marketing',
    description: 'Automated email campaigns that adapt to subscriber behavior and maximize engagement.',
    color: '#7B2FFF',
  },
  {
    icon: Share2,
    title: 'Social Media',
    description: 'AI-driven social media management with automated posting, engagement, and analytics.',
    color: '#0066FF',
  },
  {
    icon: PenTool,
    title: 'Content Creation',
    description: 'AI-generated content optimized for your brand voice and target audience.',
    color: '#00FFD1',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Insights',
    description: 'Real-time dashboards with AI-powered insights and predictive analytics.',
    color: '#00D4FF',
  },
  {
    icon: Zap,
    title: 'Paid Advertising',
    description: 'Automated ad optimization across Google, Facebook, LinkedIn, and more.',
    color: '#7B2FFF',
  },
];

const metrics = [
  { value: '3x', label: 'More Leads' },
  { value: '50%', label: 'Lower CPA' },
  { value: '10x', label: 'ROI' },
  { value: '24/7', label: 'Optimization' },
];

export default function DigitalMarketingPage() {
  return (
    <main>
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="page-title">
            AI Digital <span className="gradient-text">Marketing</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="page-subtitle">
            Transform your digital marketing with intelligent AI automation that delivers measurable results.
          </motion.p>
        </div>
      </section>

      <section style={{ padding: '60px 0', background: '#080E1C', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
            {metrics.map((metric, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '42px', fontWeight: 800, color: '#00D4FF', fontFamily: "'Syne', sans-serif" }}>{metric.value}</div>
                <div style={{ fontSize: '14px', color: '#94A3B8' }}>{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Digital Marketing <span className="gradient-text">Services</span></h2>
            <p className="section-subtitle">Comprehensive AI-powered solutions for every aspect of your digital marketing.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {services.map((service, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ background: '#080E1C', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '32px' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: `${service.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  <service.icon size={28} style={{ color: service.color }} />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '12px', color: '#fff' }}>{service.title}</h3>
                <p style={{ fontSize: '14px', color: '#94A3B8', lineHeight: 1.7 }}>{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0', background: '#080E1C', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: '16px' }}>Ready to <span className="gradient-text">Grow</span>?</h2>
          <p style={{ fontSize: '18px', color: '#94A3B8', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>Let us discuss how AI can transform your digital marketing.</p>
          <Link href="/contact" className="btn btn-primary btn-lg">Get Started <ArrowRight size={20} /></Link>
        </div>
      </section>
    </main>
  );
}
