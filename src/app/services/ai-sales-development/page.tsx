'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Bot, Layers, TrendingUp, Users, MessageSquare, Database } from 'lucide-react';

const services = [
  { icon: Layers, title: 'Agentic Workflow Design', href: '/services/agentic-workflow-design' },
  { icon: Bot, title: 'AI Sales Development', href: '/services/ai-sales-development' },
  { icon: TrendingUp, title: 'Marketing Automation', href: '/services/marketing-automation' },
  { icon: Users, title: 'Lead Generation', href: '/services/lead-generation' },
  { icon: MessageSquare, title: 'Conversational AI', href: '/services/conversational-ai' },
  { icon: Database, title: 'CRM Automation', href: '/services/crm-automation' },
];

const service = {
  icon: Bot,
  title: 'AI Sales Development',
  subtitle: 'Autonomous AI agents that sell for you 24/7',
  description: 'Our AI Sales Development service deploys autonomous agents that handle the entire sales process—from prospecting to qualification to scheduling meetings. These agents never sleep, never miss a follow-up, and continuously optimize their approach based on performance data.',
  benefits: [
    'Qualify leads instantly with AI scoring',
    'Automated email sequences that convert',
    'Meeting scheduling without back-and-forth',
    '24/7 prospect engagement',
    'Consistent follow-up automation',
    'CRM integration for seamless workflow',
  ],
  features: [
    { title: 'Lead Qualification', description: 'AI analyzes prospect data to identify the best opportunities.' },
    { title: 'Email Outreach', description: 'Personalized emails at scale with intelligent send-time optimization.' },
    { title: 'Meeting Booking', description: 'Automated scheduling that works with your calendar.' },
    { title: 'Pipeline Management', description: 'Real-time updates to your CRM with zero manual entry.' },
  ],
  color: '#7B2FFF',
};

export default function AISalesDevelopmentPage() {
  return (
    <main>
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="page-title">
            <span className="gradient-text">AI Sales</span> Development
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="page-subtitle">
            Autonomous AI agents that prospect, qualify, and engage leads 24/7
          </motion.p>
        </div>
      </section>

      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '60px' }}>
            <div>
              <div style={{ width: '80px', height: '80px', borderRadius: '20px', background: `${service.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '32px' }}>
                <service.icon size={40} style={{ color: service.color }} />
              </div>
              <h2 style={{ fontSize: '36px', fontWeight: 800, marginBottom: '24px', color: '#fff' }}>What is AI Sales Development?</h2>
              <p style={{ fontSize: '18px', color: '#94A3B8', lineHeight: 1.8, marginBottom: '40px' }}>{service.description}</p>

              <h3 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px', color: '#fff' }}>Key Benefits</h3>
              <ul style={{ listStyle: 'none', marginBottom: '40px' }}>
                {service.benefits.map((benefit, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.06)', color: '#94A3B8', fontSize: '16px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: service.color }} />
                    {benefit}
                  </li>
                ))}
              </ul>

              <h3 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px', color: '#fff' }}>Platform Features</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {service.features.map((feature, i) => (
                  <div key={i} style={{ background: '#080E1C', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '24px' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#fff', marginBottom: '8px' }}>{feature.title}</h4>
                    <p style={{ fontSize: '13px', color: '#94A3B8', lineHeight: 1.6 }}>{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{ position: 'sticky', top: '120px', background: '#080E1C', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px', padding: '32px' }}>
                <h4 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '24px', color: '#fff' }}>All Services</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {services.map((s, i) => (
                    <Link key={i} href={s.href} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', color: '#94A3B8', fontSize: '15px', transition: 'all 0.2s', background: s.href.includes('ai-sales') ? 'rgba(123,47,255,0.1)' : 'transparent' }}>
                      <s.icon size={18} style={{ color: s.href.includes('ai-sales') ? service.color : '#64748B' }} />
                      {s.title}
                    </Link>
                  ))}
                </div>
                <Link href="/contact" className="btn btn-primary" style={{ width: '100%', marginTop: '24px', justifyContent: 'center' }}>
                  Get Started <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0', background: '#080E1C', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: '16px' }}>Ready to Scale Your Sales?</h2>
          <p style={{ fontSize: '18px', color: '#94A3B8', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>Let our AI agents start selling for you today.</p>
          <Link href="/contact" className="btn btn-primary btn-lg">Book a Demo <ArrowRight size={20} /></Link>
        </div>
      </section>
    </main>
  );
}
