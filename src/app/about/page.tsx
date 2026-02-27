'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Target, Zap, Users, Award } from 'lucide-react';

const stats = [
  { value: '500+', label: 'AI Agents Deployed' },
  { value: '3x', label: 'Average ROI Increase' },
  { value: '50+', label: 'Enterprise Clients' },
  { value: '99.9%', label: 'Uptime Guaranteed' },
];

const values = [
  {
    icon: Zap,
    title: 'Innovation First',
    description: 'We stay at the cutting edge of AI technology to deliver the most advanced solutions.',
  },
  {
    icon: Target,
    title: 'Results Driven',
    description: 'Every solution we build is focused on delivering measurable business outcomes.',
  },
  {
    icon: Users,
    title: 'Client Partnership',
    description: 'We work closely with our clients as partners, not vendors, to ensure success.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We hold ourselves to the highest standards in everything we do.',
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="page-title">
            About <span className="gradient-text">Netwit</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="page-subtitle">
We are on a mission to transform businesses through intelligent AI automation
          </motion.p>
        </div>
      </section>

      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '36px', fontWeight: 800, marginBottom: '24px', color: '#fff' }}>Our Story</h2>
              <p style={{ fontSize: '16px', color: '#94A3B8', lineHeight: 1.8, marginBottom: '20px' }}>
                Founded in Vancouver, BC, Netwit was born from a simple observation: businesses were drowning in repetitive tasks that could be automated with AI. Our founders, with decades of experience in AI and enterprise software, set out to change that.
              </p>
              <p style={{ fontSize: '16px', color: '#94A3B8', lineHeight: 1.8, marginBottom: '20px' }}>
                Today, we help companies across industries deploy autonomous AI agents that handle sales, marketing, operations, and more. Our mission is simple: let humans do what they do best—create, innovate, and solve complex problems—while AI handles the rest.
              </p>
              <p style={{ fontSize: '16px', color: '#94A3B8', lineHeight: 1.8 }}>
                We have deployed over 500 AI agents for 50+ enterprise clients, generating over $100M in combined revenue for our partners. And we are just getting started.
              </p>
            </div>
            <div style={{ background: '#080E1C', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px', padding: '48px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
                {stats.map((stat, i) => (
                  <div key={i} style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '48px', fontWeight: 800, color: '#00D4FF', fontFamily: "'Syne', sans-serif" }}>{stat.value}</div>
                    <div style={{ fontSize: '14px', color: '#94A3B8' }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '100px 0', background: '#080E1C' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our <span className="gradient-text">Values</span></h2>
            <p className="section-subtitle">The principles that guide everything we do</p>
          </div>
          <div className="grid-4">
            {values.map((value, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ background: '#03060F', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '32px', textAlign: 'center' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'rgba(0,212,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <value.icon size={32} style={{ color: '#00D4FF' }} />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px', color: '#fff' }}>{value.title}</h3>
                <p style={{ fontSize: '14px', color: '#94A3B8', lineHeight: 1.7 }}>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '100px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: '24px' }}>Ready to Work Together?</h2>
          <p style={{ fontSize: '18px', color: '#94A3B8', maxWidth: '500px', margin: '0 auto 32px' }}>Join the companies transforming their business with AI.</p>
          <Link href="/contact" className="btn btn-primary btn-lg">Get in Touch <ArrowRight size={20} /></Link>
        </div>
      </section>
    </main>
  );
}
