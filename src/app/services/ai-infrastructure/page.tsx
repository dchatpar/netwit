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
  title: 'AI Infrastructure',
  subtitle: 'Enterprise-grade infrastructure for AI workloads',
  description: 'Our AI Infrastructure service provides the robust, scalable foundation needed to deploy and run AI models at enterprise scale. From cloud architecture to on-premise solutions, we build infrastructure that delivers performance, reliability, and cost-efficiency.',
  benefits: [
    'Scalable architecture that grows with your needs',
    '99.99% uptime with redundant systems',
    'Cost optimization for AI workloads',
    'Enterprise-grade security and compliance',
    'Hybrid and multi-cloud support',
    '24/7 monitoring and support',
  ],
  features: [
    { title: 'Cloud Architecture', description: 'Design and implement scalable cloud architectures optimized for AI workloads on AWS, GCP, or Azure.' },
    { title: 'GPU Infrastructure', description: 'High-performance GPU clusters for training and inference, on-demand or dedicated.' },
    { title: 'MLOps Platform', description: 'End-to-end machine learning operations including CI/CD, model versioning, and deployment pipelines.' },
    { title: 'Data Pipeline', description: 'Robust data pipelines that feed your AI models with clean, processed data in real-time.' },
    { title: 'Monitoring & Observability', description: 'Comprehensive monitoring for model performance, resource utilization, and cost tracking.' },
    { title: 'Security & Compliance', description: 'Bank-level security with SOC 2, HIPAA, and GDPR compliance options.' },
  ],
  useCases: [
    { title: 'Enterprise AI Deployment', description: 'Scale AI models across the organization with reliable, governed infrastructure.' },
    { title: 'Research & Development', description: 'High-performance computing environments for AI research and experimentation.' },
    { title: 'Production AI', description: 'Mission-critical AI systems that require 99.99% uptime and sub-second latency.' },
  ],
  color: '#3B82F6',
};

export default function AIInfrastructurePage() {
  return (
    <main>
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="page-title">
            AI <span className="gradient-text">Infrastructure</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="page-subtitle">
            Enterprise-grade infrastructure for AI workloads. Build the foundation for scalable, reliable AI.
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
              <h2 style={{ fontSize: '36px', fontWeight: 800, marginBottom: '24px', color: '#fff' }}>What is AI Infrastructure?</h2>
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
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '40px' }}>
                {service.features.map((feature, i) => (
                  <div key={i} style={{ background: '#080E1C', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '24px' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#fff', marginBottom: '8px' }}>{feature.title}</h4>
                    <p style={{ fontSize: '13px', color: '#94A3B8', lineHeight: 1.6 }}>{feature.description}</p>
                  </div>
                ))}
              </div>

              <h3 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px', color: '#fff' }}>Use Cases</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {service.useCases.map((useCase, i) => (
                  <div key={i} style={{ background: '#080E1C', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '24px' }}>
                    <h4 style={{ fontSize: '18px', fontWeight: 600, color: '#fff', marginBottom: '8px' }}>{useCase.title}</h4>
                    <p style={{ fontSize: '14px', color: '#94A3B8', lineHeight: 1.6 }}>{useCase.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{ position: 'sticky', top: '120px', background: '#080E1C', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px', padding: '32px' }}>
                <h4 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '24px', color: '#fff' }}>All Services</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {services.map((s, i) => (
                    <Link key={i} href={s.href} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', color: '#94A3B8', fontSize: '15px', background: s.href.includes('ai-infrastructure') ? 'rgba(59,130,246,0.1)' : 'transparent' }}>
                      <s.icon size={18} style={{ color: s.href.includes('ai-infrastructure') ? service.color : '#64748B' }} />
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
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: '16px' }}>Ready to Build Your AI Foundation?</h2>
          <p style={{ fontSize: '18px', color: '#94A3B8', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>Let us help you build enterprise-grade AI infrastructure.</p>
          <Link href="/contact" className="btn btn-primary btn-lg">Book a Consultation <ArrowRight size={20} /></Link>
        </div>
      </section>
    </main>
  );
}
