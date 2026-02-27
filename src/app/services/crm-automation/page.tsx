'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Database, Layers, Bot, TrendingUp, Users, MessageSquare } from 'lucide-react';

const services = [
  { icon: Layers, title: 'Agentic Workflow Design', href: '/services/agentic-workflow-design' },
  { icon: Bot, title: 'AI Sales Development', href: '/services/ai-sales-development' },
  { icon: TrendingUp, title: 'Marketing Automation', href: '/services/marketing-automation' },
  { icon: Users, title: 'Lead Generation', href: '/services/lead-generation' },
  { icon: MessageSquare, title: 'Conversational AI', href: '/services/conversational-ai' },
  { icon: Database, title: 'CRM Automation', href: '/services/crm-automation' },
];

const service = {
  icon: Database,
  title: 'CRM Automation',
  subtitle: 'Streamline your customer relationship management',
  description: 'Our CRM Automation service eliminates manual data entry and repetitive tasks. Intelligent agents automatically update records, trigger workflows, and keep your team focused on building relationships instead of data entry.',
  color: '#F59E0B',
};

export default function CRMAutomationPage() {
  return (
    <main>
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="page-title">
            CRM <span className="gradient-text">Automation</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="page-subtitle">
            Streamline your customer relationship management with intelligent automation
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
              <h2 style={{ fontSize: '36px', fontWeight: 800, marginBottom: '24px', color: '#fff' }}>What is CRM Automation?</h2>
              <p style={{ fontSize: '18px', color: '#94A3B8', lineHeight: 1.8, marginBottom: '40px' }}>{service.description}</p>
            </div>
            <div>
              <div style={{ position: 'sticky', top: '120px', background: '#080E1C', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px', padding: '32px' }}>
                <h4 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '24px', color: '#fff' }}>All Services</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {services.map((s, i) => (
                    <Link key={i} href={s.href} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', color: '#94A3B8', fontSize: '15px', background: s.href.includes('crm') ? 'rgba(245,158,11,0.1)' : 'transparent' }}>
                      <s.icon size={18} style={{ color: s.href.includes('crm') ? service.color : '#64748B' }} />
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
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: '16px' }}>Ready to Automate Your CRM?</h2>
          <Link href="/contact" className="btn btn-primary btn-lg">Get Started <ArrowRight size={20} /></Link>
        </div>
      </section>
    </main>
  );
}
