'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Server, Layers, Bot, TrendingUp, Users, MessageSquare, Database } from 'lucide-react';

const services = [
  { icon: Layers, title: 'Agentic Workflow Design', href: '/services/agentic-workflow-design' },
  { icon: Bot, title: 'AI Sales Development', href: '/services/ai-sales-development' },
  { icon: TrendingUp, title: 'Marketing Automation', href: '/services/marketing-automation' },
  { icon: Users, title: 'Lead Generation', href: '/services/lead-generation' },
  { icon: MessageSquare, title: 'Conversational AI', href: '/services/conversational-ai' },
  { icon: Database, title: 'CRM Automation', href: '/services/crm-automation' },
];

const service = {
  icon: Server,
  title: 'Managed Operations',
  subtitle: 'Full-service AI operations management',
  description: 'Our Managed Operations service provides comprehensive management of your AI systems, so you can focus on your business. We handle everything from monitoring and optimization to troubleshooting and scaling—delivering enterprise-grade operations without the overhead.',
  benefits: [
    '99.9% uptime guaranteed',
    '24/7 proactive monitoring',
    'Automatic performance optimization',
    'Rapid incident response',
    'Dedicated operations team',
    'Monthly performance reports',
  ],
  features: [
    { title: 'Proactive Monitoring', description: 'Round-the-clock monitoring of your AI systems with alerts for any issues before they impact your business.' },
    { title: 'Performance Optimization', description: 'Continuous tuning and optimization of your AI models for better accuracy, speed, and cost-efficiency.' },
    { title: 'Incident Management', description: 'Rapid response to any issues with clear communication and resolution within agreed SLAs.' },
    { title: 'Capacity Planning', description: 'Proactive scaling recommendations based on usage trends and growth projections.' },
    { title: 'Security Updates', description: 'Regular security patches and updates to keep your AI systems protected.' },
    { title: 'Knowledge Transfer', description: 'Regular training sessions and documentation to keep your team informed.' },
  ],
  plans: [
    {
      name: 'Standard',
      price: '$2,500',
      period: '/month',
      description: 'For businesses with basic AI needs',
      features: ['8x5 monitoring', 'Monthly reports', 'Email support', '1-hour response time'],
    },
    {
      name: 'Professional',
      price: '$5,000',
      period: '/month',
      description: 'For businesses with growing AI needs',
      features: ['24/7 monitoring', 'Weekly reports', 'Priority support', '30-min response time', 'Performance optimization'],
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'For businesses with complex AI needs',
      features: ['24/7 monitoring', 'Real-time dashboards', 'Dedicated team', '15-min response time', 'Custom SLAs', 'On-site visits'],
    },
  ],
  color: '#10B981',
};

export default function ManagedOperationsPage() {
  return (
    <main>
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="page-title">
            Managed <span className="gradient-text">Operations</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="page-subtitle">
            Full-service AI operations management. We handle the operations so you can focus on your business.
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
              <h2 style={{ fontSize: '36px', fontWeight: 800, marginBottom: '24px', color: '#fff' }}>What is Managed Operations?</h2>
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

              <h3 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px', color: '#fff' }}>What is Included</h3>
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
                    <Link key={i} href={s.href} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', color: '#94A3B8', fontSize: '15px', background: s.href.includes('managed') ? 'rgba(16,185,129,0.1)' : 'transparent' }}>
                      <s.icon size={18} style={{ color: s.href.includes('managed') ? service.color : '#64748B' }} />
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

      <section style={{ padding: '100px 0', background: '#080E1C' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Managed Operations <span className="gradient-text">Plans</span></h2>
            <p className="section-subtitle">Choose the plan that fits your needs</p>
          </div>
          <div className="grid-3">
            {service.plans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  background: i === 1 ? 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(0,212,255,0.1))' : '#03060F',
                  border: `1px solid ${i === 1 ? 'rgba(16,185,129,0.3)' : 'rgba(255,255,255,0.06)'}`,
                  borderRadius: '24px',
                  padding: '32px',
                  position: 'relative',
                }}
              >
                {i === 1 && (
                  <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', padding: '6px 16px', background: 'linear-gradient(135deg, #10B981, #00D4FF)', borderRadius: '20px', fontSize: '12px', fontWeight: 700, color: '#000' }}>
                    MOST POPULAR
                  </div>
                )}
                <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{plan.name}</h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '40px', fontWeight: 800, color: '#fff', fontFamily: "'Syne', sans-serif" }}>{plan.price}</span>
                  <span style={{ fontSize: '14px', color: '#64748B' }}>{plan.period}</span>
                </div>
                <p style={{ fontSize: '14px', color: '#94A3B8', marginBottom: '24px' }}>{plan.description}</p>
                <ul style={{ listStyle: 'none', marginBottom: '32px' }}>
                  {plan.features.map((feature, j) => (
                    <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 0', fontSize: '14px', color: '#94A3B8' }}>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'rgba(16,185,129,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6L5 9L10 3" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className={i === 1 ? 'btn btn-primary' : 'btn btn-outline'} style={{ width: '100%', justifyContent: 'center' }}>
                  Get Started <ArrowRight size={18} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: '16px' }}>Need Custom Operations?</h2>
          <p style={{ fontSize: '18px', color: '#94A3B8', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>We offer custom managed operations plans for enterprises with unique requirements.</p>
          <Link href="/contact" className="btn btn-primary btn-lg">Talk to Sales <ArrowRight size={20} /></Link>
        </div>
      </section>
    </main>
  );
}
