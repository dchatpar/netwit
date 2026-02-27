'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Layers, Bot, TrendingUp, Users, MessageSquare, Database } from 'lucide-react';

const services = [
  {
    icon: Layers,
    title: 'Agentic Workflow Design',
    description: 'Custom multi-agent systems that automate complex business processes end-to-end. Design, deploy, and scale autonomous workflows that adapt to your unique requirements.',
    color: '#00D4FF',
    href: '/services/agentic-workflow-design',
    features: ['Custom Agent Architecture', 'Process Automation', 'Scalable Solutions', 'Integration APIs'],
  },
  {
    icon: Bot,
    title: 'AI Sales Development',
    description: 'Autonomous AI agents that prospect, qualify, and engage leads 24/7. Never miss a opportunity with round-the-clock AI selling on your team.',
    color: '#7B2FFF',
    href: '/services/ai-sales-development',
    features: ['Lead Qualification', 'Email Outreach', 'Meeting Scheduling', 'Pipeline Management'],
  },
  {
    icon: TrendingUp,
    title: 'Marketing Automation',
    description: 'Intelligent campaigns that adapt in real-time to maximize engagement and conversions. Data-driven marketing that learns and optimizes itself.',
    color: '#0066FF',
    href: '/services/marketing-automation',
    features: ['Campaign Optimization', 'Personalization Engine', 'A/B Testing', 'Analytics Dashboard'],
  },
  {
    icon: Users,
    title: 'Lead Generation',
    description: 'AI-powered prospecting that identifies and nurtures high-quality leads. Build predictable revenue pipelines with intelligent automation.',
    color: '#00FFD1',
    href: '/services/lead-generation',
    features: ['Intent Data', 'Lead Scoring', 'Nurture Sequences', 'Conversion Tracking'],
  },
  {
    icon: MessageSquare,
    title: 'Conversational AI',
    description: 'Intelligent chatbots and voice assistants that engage customers naturally. Provide 24/7 support while reducing costs and improving satisfaction.',
    color: '#FF6B6B',
    href: '/services/conversational-ai',
    features: ['Natural Language Processing', 'Multi-channel Support', 'Sentiment Analysis', 'Handoff to Humans'],
  },
  {
    icon: Database,
    title: 'CRM Automation',
    description: 'Streamline your customer relationship management with intelligent automation. Keep your data clean and your team focused on closing deals.',
    color: '#F59E0B',
    href: '/services/crm-automation',
    features: ['Data Entry Automation', 'Workflow Triggers', 'Pipeline Updates', 'Reporting & Analytics'],
  },
];

export default function ServicesPage() {
  return (
    <main>
      {/* Page Header */}
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="page-title"
          >
            Our <span className="gradient-text">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="page-subtitle"
          >
            Comprehensive AI automation solutions designed to transform every aspect of your business.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section style={{ padding: '100px 0' }}>
        <div className="container">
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
                  borderRadius: '24px',
                  padding: '40px',
                  transition: 'all 0.3s ease',
                }}
                className="card"
              >
                <div style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '18px',
                  background: `${service.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '28px',
                }}>
                  <service.icon size={36} style={{ color: service.color }} />
                </div>
                <h3 style={{ fontSize: '26px', fontWeight: 700, marginBottom: '16px', color: '#fff' }}>
                  {service.title}
                </h3>
                <p style={{ fontSize: '16px', color: '#94A3B8', lineHeight: 1.8, marginBottom: '28px' }}>
                  {service.description}
                </p>
                <div style={{ marginBottom: '28px' }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#64748B', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Key Features
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {service.features.map((feature, j) => (
                      <span key={j} style={{
                        padding: '6px 14px',
                        background: 'rgba(255,255,255,0.04)',
                        borderRadius: '20px',
                        fontSize: '13px',
                        color: '#94A3B8',
                      }}>
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
                <Link href={service.href} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Learn More <ArrowRight size={18} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 0', background: '#080E1C', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: '16px' }}>
            Not Sure Which Service You Need?
          </h2>
          <p style={{ fontSize: '18px', color: '#94A3B8', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>
            Our team will help you identify the best AI solutions for your business.
          </p>
          <Link href="/contact" className="btn btn-primary btn-lg">
            Talk to an Expert <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
}
