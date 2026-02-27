'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Linkedin, Mail, Sparkles, Shield, Zap, Lightbulb, Users } from 'lucide-react';

const leadership = [
  {
    name: 'Alex Thompson',
    role: 'CEO & Co-Founder',
    bio: 'Former VP of AI at a Fortune 500 company with 15+ years in enterprise software and AI. Led teams that delivered $100M+ in revenue. Stanford CS alumnus.',
    color: '#00D4FF',
    values: [Sparkles, 'Visionary'],
    image: null,
  },
  {
    name: 'Sarah Chen',
    role: 'CTO & Co-Founder',
    bio: 'PhD in Machine Learning from MIT. Former Google AI researcher with 20+ papers in top conferences. Expert in multi-agent systems and NLP.',
    color: '#7B2FFF',
    values: [Shield, 'Technical'],
    image: null,
  },
  {
    name: 'Michael Rodriguez',
    role: 'VP of Sales',
    bio: '20 years in enterprise sales. Built sales teams at 3 successful startups from seed to exit. Known for building high-performing teams.',
    color: '#0066FF',
    values: [Users, 'Leader'],
    image: null,
  },
  {
    name: 'David Park',
    role: 'VP of Engineering',
    bio: 'Former engineering lead at AWS. Expert in distributed systems and cloud architecture. Built systems serving 1B+ users.',
    color: '#00FFD1',
    values: [Zap, 'Architect'],
    image: null,
  },
];

const team = [
  {
    name: 'Lisa Wang',
    role: 'Head of AI Research',
    bio: 'PhD in AI from Berkeley. Specializes in reinforcement learning and autonomous agents.',
    color: '#FF6B6B',
  },
  {
    name: 'James Wilson',
    role: 'Head of Product',
    bio: 'Former product lead at Salesforce. Expert in enterprise SaaS product strategy.',
    color: '#F59E0B',
  },
  {
    name: 'Emily Johnson',
    role: 'Head of Customer Success',
    bio: '15 years in customer success. Built success programs at 2 enterprise SaaS companies.',
    color: '#8B5CF6',
  },
  {
    name: 'Robert Kim',
    role: 'Head of Operations',
    bio: 'Operations expert with experience scaling startups from 10 to 500 employees.',
    color: '#EC4899',
  },
  {
    name: 'Amanda Lee',
    role: 'Senior AI Engineer',
    bio: 'Expert in LLM fine-tuning and prompt engineering. 8 years in AI development.',
    color: '#14B8A6',
  },
  {
    name: 'Chris Martinez',
    role: 'Senior Solutions Architect',
    bio: 'Enterprise integration specialist. Designed 100+ AI implementations.',
    color: '#F97316',
  },
];

const values = [
  {
    icon: Sparkles,
    title: 'Innovation',
    description: 'We push the boundaries of what AI can do. We do not settle for incremental improvements—we aim for transformative change.',
  },
  {
    icon: Shield,
    title: 'Trust',
    description: 'We build systems our clients can rely on. Security, privacy, and reliability are not afterthoughts—they are foundational.',
  },
  {
    icon: Zap,
    title: 'Impact',
    description: 'Every line of code we write is aimed at delivering real business results. We measure success by your outcomes.',
  },
  {
    icon: Lightbulb,
    title: 'Learning',
    description: 'The AI landscape evolves rapidly. We are committed to continuous learning and staying at the forefront of the field.',
  },
];

export default function TeamPage() {
  return (
    <main>
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="page-title">
            Meet Our <span className="gradient-text">Leadership</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="page-subtitle">
            The minds behind Netwit is AI revolution. Industry veterans with decades of combined experience in AI, enterprise software, and scaling businesses.
          </motion.p>
        </div>
      </section>

      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div className="grid-4" style={{ gap: '24px' }}>
            {leadership.map((leader, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ background: '#080E1C', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px', padding: '32px', textAlign: 'center' }}
              >
                <div style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${leader.color}30, ${leader.color}10)`,
                  border: `2px solid ${leader.color}`,
                  margin: '0 auto 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <span style={{ fontSize: '48px', fontWeight: 700, color: leader.color }}>
                    {leader.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{leader.name}</h3>
                <p style={{ fontSize: '14px', fontWeight: 600, color: leader.color, marginBottom: '16px' }}>{leader.role}</p>
                <p style={{ fontSize: '14px', color: '#94A3B8', lineHeight: 1.7, marginBottom: '20px' }}>{leader.bio}</p>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                  <a href="#" style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94A3B8' }}>
                    <Linkedin size={18} />
                  </a>
                  <a href="#" style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94A3B8' }}>
                    <Mail size={18} />
                  </a>
                </div>
              </motion.div>
            ))}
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
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ background: '#03060F', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '32px', textAlign: 'center' }}
              >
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
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Join Our <span className="gradient-text">Team</span></h2>
            <p className="section-subtitle">Work with the best in AI. We are always looking for talented individuals.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                style={{ background: '#080E1C', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '24px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${member.color}30, ${member.color}10)`,
                    border: `2px solid ${member.color}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <span style={{ fontSize: '18px', fontWeight: 700, color: member.color }}>
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#fff' }}>{member.name}</h4>
                    <p style={{ fontSize: '13px', color: '#64748B' }}>{member.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link href="/careers" className="btn btn-primary btn-lg">
              View Open Positions <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0', background: '#080E1C', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: '16px' }}>Want to Work With Us?</h2>
          <p style={{ fontSize: '18px', color: '#94A3B8', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>
            Join the team that is shaping the future of AI automation.
          </p>
          <Link href="/contact" className="btn btn-primary btn-lg">Get in Touch <ArrowRight size={20} /></Link>
        </div>
      </section>
    </main>
  );
}
