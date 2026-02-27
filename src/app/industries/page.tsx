'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Cloud, Building2, Stethoscope, ShoppingCart, Factory, Home } from 'lucide-react';

const industries = [
  {
    icon: Cloud,
    title: 'SaaS',
    description: 'AI-powered solutions for software companies looking to accelerate growth and reduce churn.',
    color: '#00D4FF',
    features: ['Customer Success Automation', 'Lead Scoring', 'Revenue Operations'],
  },
  {
    icon: Building2,
    title: 'Finance',
    description: 'Secure AI agents for financial services that maintain compliance while improving efficiency.',
    color: '#7B2FFF',
    features: ['Compliance Automation', 'Risk Assessment', 'Client Onboarding'],
  },
  {
    icon: Stethoscope,
    title: 'Healthcare',
    description: 'HIPAA-compliant AI solutions that streamline patient care and administrative tasks.',
    color: '#00FFD1',
    features: ['Patient Scheduling', 'Documentation', 'Follow-up Automation'],
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce',
    description: 'Personalized shopping experiences and automated customer support for online retailers.',
    color: '#FF6B6B',
    features: ['Product Recommendations', 'Cart Recovery', 'Support Automation'],
  },
  {
    icon: Factory,
    title: 'Manufacturing',
    description: 'Intelligent automation for production workflows and supply chain management.',
    color: '#F59E0B',
    features: ['Production Planning', 'Quality Control', 'Inventory Management'],
  },
  {
    icon: Home,
    title: 'Real Estate',
    description: 'AI-powered lead management and client relationships for real estate professionals.',
    color: '#3B82F6',
    features: ['Lead Qualification', 'Property Matching', 'Client Nurture'],
  },
];

export default function IndustriesPage() {
  return (
    <main>
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="page-title">
            Industries We <span className="gradient-text">Serve</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="page-subtitle">
            Tailored AI solutions for every industry
          </motion.p>
        </div>
      </section>

      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div className="grid-3" style={{ gap: '24px' }}>
            {industries.map((industry, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ background: '#080E1C', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px', padding: '40px' }} className="card">
                <div style={{ width: '72px', height: '72px', borderRadius: '18px', background: `${industry.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                  <industry.icon size={36} style={{ color: industry.color }} />
                </div>
                <h3 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '12px', color: '#fff' }}>{industry.title}</h3>
                <p style={{ fontSize: '15px', color: '#94A3B8', lineHeight: 1.7, marginBottom: '24px' }}>{industry.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {industry.features.map((feature, j) => (
                    <span key={j} style={{ padding: '6px 12px', background: 'rgba(255,255,255,0.04)', borderRadius: '20px', fontSize: '12px', color: '#94A3B8' }}>{feature}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0', background: '#080E1C', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: '16px' }}>Do not See Your Industry?</h2>
          <p style={{ fontSize: '18px', color: '#94A3B8', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>Our AI solutions are adaptable to any industry. Let us discuss your needs.</p>
          <Link href="/contact" className="btn btn-primary btn-lg">Talk to an Expert <ArrowRight size={20} /></Link>
        </div>
      </section>
    </main>
  );
}
