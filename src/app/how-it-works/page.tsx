'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Search, Settings, Rocket, TrendingUp, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Discovery & Analysis',
    description: 'We analyze your current processes, identify bottlenecks, and determine where AI can deliver the biggest impact.',
    details: ['Process Audit', 'Opportunity Assessment', 'ROI Analysis', 'Strategy Roadmap'],
  },
  {
    icon: Settings,
    title: 'Design & Development',
    description: 'Our team designs custom AI agent architectures and builds solutions tailored to your specific requirements.',
    details: ['Architecture Design', 'Agent Development', 'Integration Setup', 'Security Implementation'],
  },
  {
    icon: Rocket,
    title: 'Deployment & Testing',
    description: 'We deploy agents in a controlled environment, test thoroughly, and ensure everything works seamlessly.',
    details: ['Staged Rollout', 'Performance Testing', 'User Training', 'Documentation'],
  },
  {
    icon: TrendingUp,
    title: 'Optimization & Scale',
    description: 'Agents continuously learn and improve. We monitor performance, optimize, and scale as your needs grow.',
    details: ['Performance Monitoring', 'Continuous Learning', 'Scaling Planning', 'Ongoing Support'],
  },
];

const benefits = [
  'Reduce operational costs by up to 70%',
  'Free your team from repetitive tasks',
  'Scale operations without adding headcount',
  'Get actionable insights from AI analytics',
  'Improve customer satisfaction scores',
  'Achieve faster time-to-market',
];

export default function HowItWorksPage() {
  return (
    <main>
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="page-title">
            How It <span className="gradient-text">Works</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="page-subtitle">
            A proven 4-step process to transform your business with AI
          </motion.p>
        </div>
      </section>

      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {steps.map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
                <div style={{ flex: '0 0 60px', height: '60px', borderRadius: '16px', background: `linear-gradient(135deg, ${i === 0 ? '#00D4FF' : i === 1 ? '#7B2FFF' : i === 2 ? '#0066FF' : '#00FFD1'}, transparent)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '-24px', left: '50%', transform: 'translateX(-50%)', width: '40px', height: '40px', borderRadius: '50%', background: '#080E1C', border: '2px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 700, color: '#00D4FF' }}>0{i + 1}</div>
                  <step.icon size={28} style={{ color: '#fff' }} />
                </div>
                <div style={{ flex: 1, background: '#080E1C', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px', padding: '40px' }}>
                  <h3 style={{ fontSize: '26px', fontWeight: 700, marginBottom: '12px', color: '#fff' }}>{step.title}</h3>
                  <p style={{ fontSize: '16px', color: '#94A3B8', lineHeight: 1.7, marginBottom: '24px' }}>{step.description}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {step.details.map((detail, j) => (
                      <span key={j} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', background: 'rgba(255,255,255,0.04)', borderRadius: '20px', fontSize: '13px', color: '#94A3B8' }}>
                        <CheckCircle size={14} style={{ color: '#00D4FF' }} /> {detail}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '100px 0', background: '#080E1C' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '36px', fontWeight: 800, marginBottom: '24px', color: '#fff' }}>Why Choose Netwit?</h2>
              <p style={{ fontSize: '16px', color: '#94A3B8', lineHeight: 1.8, marginBottom: '32px' }}>
                We do not just build AI agents—we build solutions that deliver real business results. Our approach combines cutting-edge technology with deep industry expertise.
              </p>
              <ul style={{ listStyle: 'none' }}>
                {benefits.map((benefit, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.06)', color: '#94A3B8' }}>
                    <CheckCircle size={18} style={{ color: '#00D4FF' }} /> {benefit}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(123,47,255,0.1))', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px', padding: '48px', textAlign: 'center' }}>
              <div style={{ fontSize: '64px', fontWeight: 800, color: '#00D4FF', fontFamily: "'Syne', sans-serif", marginBottom: '8px' }}>500+</div>
              <div style={{ fontSize: '18px', color: '#fff', marginBottom: '24px' }}>AI Agents Deployed</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div>
                  <div style={{ fontSize: '32px', fontWeight: 700, color: '#fff' }}>50+</div>
                  <div style={{ fontSize: '14px', color: '#64748B' }}>Enterprise Clients</div>
                </div>
                <div>
                  <div style={{ fontSize: '32px', fontWeight: 700, color: '#fff' }}>3x</div>
                  <div style={{ fontSize: '14px', color: '#64748B' }}>Average ROI</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: '16px' }}>Ready to Get Started?</h2>
          <p style={{ fontSize: '18px', color: '#94A3B8', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>Schedule a free consultation to discuss your AI automation needs.</p>
          <Link href="/contact" className="btn btn-primary btn-lg">Book a Consultation <ArrowRight size={20} /></Link>
        </div>
      </section>
    </main>
  );
}
