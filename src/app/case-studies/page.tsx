'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, TrendingUp, Users, DollarSign, Zap } from 'lucide-react';

const caseStudies = [
  {
    company: 'TechCorp',
    industry: 'SaaS',
    title: 'How TechCorp Increased Sales by 300% with AI Agents',
    challenge: 'TechCorp was struggling with lead qualification and manual follow-ups. Their sales team was overwhelmed and missing opportunities.',
    solution: 'We deployed AI agents that automatically qualified leads, scheduled meetings, and nurtured prospects through personalized email sequences.',
    results: [
      { icon: TrendingUp, value: '300%', label: 'More Qualified Leads' },
      { icon: Users, value: '50+', label: 'Hours Saved/Week' },
      { icon: DollarSign, value: '$2M', label: 'Revenue Impact' },
    ],
    color: '#00D4FF',
  },
  {
    company: 'GrowthStartup',
    industry: 'E-commerce',
    title: 'Scaling Customer Support Without Hiring',
    challenge: 'GrowthStartup was experiencing rapid growth but couldn\'t keep up with customer support inquiries, leading to poor reviews.',
    solution: 'We implemented conversational AI agents that handled 80% of inquiries automatically, with seamless handoff to human agents when needed.',
    results: [
      { icon: Zap, value: '80%', label: 'Auto-Resolved Tickets' },
      { icon: TrendingUp, value: '4.8', label: 'App Rating' },
      { icon: Users, value: '60%', label: 'CSAT Improvement' },
    ],
    color: '#7B2FFF',
  },
  {
    company: 'EnterpriseCo',
    industry: 'Finance',
    title: 'Automating Compliance in Financial Services',
    challenge: 'EnterpriseCo faced increasing regulatory requirements and manual compliance processes that were costly and error-prone.',
    solution: 'We built custom AI agents that automated compliance documentation, risk assessments, and client onboarding workflows.',
    results: [
      { icon: TrendingUp, value: '90%', label: 'Faster Onboarding' },
      { icon: DollarSign, value: '$500K', label: 'Cost Savings/Year' },
      { icon: Zap, value: '100%', label: 'Compliance Rate' },
    ],
    color: '#0066FF',
  },
  {
    company: 'MedHealth',
    industry: 'Healthcare',
    title: 'Transforming Patient Engagement',
    challenge: 'MedHealth needed to improve patient follow-up and appointment scheduling while maintaining HIPAA compliance.',
    solution: 'We deployed HIPAA-compliant AI agents that automated appointment reminders, follow-ups, and patient inquiries.',
    results: [
      { icon: Users, value: '40%', label: 'No-Show Reduction' },
      { icon: TrendingUp, value: '25%', label: 'More Appointments' },
      { icon: Zap, value: '24/7', label: 'Patient Access' },
    ],
    color: '#00FFD1',
  },
];

export default function CaseStudiesPage() {
  return (
    <main>
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="page-title">
            Case <span className="gradient-text">Studies</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="page-subtitle">
            Real results from real clients. See how we are helping businesses transform with AI.
          </motion.p>
        </div>
      </section>

      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            {caseStudies.map((study, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ background: '#080E1C', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px', padding: '48px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                      <span style={{ padding: '6px 12px', background: `${study.color}15`, borderRadius: '20px', fontSize: '12px', fontWeight: 600, color: study.color }}>{study.industry}</span>
                      <span style={{ fontSize: '14px', color: '#64748B' }}>{study.company}</span>
                    </div>
                    <h3 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '20px', color: '#fff' }}>{study.title}</h3>
                    <p style={{ fontSize: '15px', color: '#94A3B8', lineHeight: 1.7, marginBottom: '16px' }}>
                      <strong style={{ color: '#fff' }}>Challenge:</strong> {study.challenge}
                    </p>
                    <p style={{ fontSize: '15px', color: '#94A3B8', lineHeight: 1.7, marginBottom: '24px' }}>
                      <strong style={{ color: '#fff' }}>Solution:</strong> {study.solution}
                    </p>
                    <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: study.color, fontWeight: 600 }}>Learn more <ArrowRight size={16} /></Link>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                    {study.results.map((result, j) => (
                      <div key={j} style={{ background: '#03060F', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '24px', textAlign: 'center' }}>
                        <result.icon size={24} style={{ color: study.color, marginBottom: '12px' }} />
                        <div style={{ fontSize: '28px', fontWeight: 800, color: '#fff', fontFamily: "'Syne', sans-serif" }}>{result.value}</div>
                        <div style={{ fontSize: '12px', color: '#64748B' }}>{result.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0', background: '#080E1C', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: '16px' }}>Ready to Write Your Success Story?</h2>
          <p style={{ fontSize: '18px', color: '#94A3B8', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>Join the companies achieving remarkable results with Netwit AI.</p>
          <Link href="/contact" className="btn btn-primary btn-lg">Get Started <ArrowRight size={20} /></Link>
        </div>
      </section>
    </main>
  );
}
