'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, MapPin, Clock, DollarSign, Heart, Zap, Users, Globe, Coffee } from 'lucide-react';

const benefits = [
  { icon: Zap, title: 'Remote-First', description: 'Work from anywhere in the world. We are fully distributed.' },
  { icon: Heart, title: 'Health & Wellness', description: 'Comprehensive health, dental, and vision insurance plus wellness stipend.' },
  { icon: DollarSign, title: 'Competitive Pay', description: 'Industry-leading salaries with equity opportunities for all.' },
  { icon: Coffee, title: 'Unlimited PTO', description: 'Take the time you need to recharge and stay fresh.' },
  { icon: Globe, title: 'Learning Budget', description: '$5,000 annual budget for conferences, courses, and books.' },
  { icon: Users, title: 'Team Events', description: 'Quarterly in-person retreats and monthly team virtual events.' },
];

const openPositions = [
  {
    department: 'Engineering',
    positions: [
      { title: 'Senior AI Engineer', location: 'Remote', type: 'Full-time', salary: '$180k - $250k' },
      { title: 'Machine Learning Engineer', location: 'Remote', type: 'Full-time', salary: '$150k - $220k' },
      { title: 'Full-Stack Engineer', location: 'Remote', type: 'Full-time', salary: '$140k - $200k' },
      { title: 'DevOps Engineer', location: 'Remote', type: 'Full-time', salary: '$130k - $180k' },
    ],
  },
  {
    department: 'Product',
    positions: [
      { title: 'Product Manager, AI Products', location: 'Remote', type: 'Full-time', salary: '$160k - $220k' },
      { title: 'Technical Product Manager', location: 'Remote', type: 'Full-time', salary: '$150k - $200k' },
    ],
  },
  {
    department: 'Sales',
    positions: [
      { title: 'Enterprise Account Executive', location: 'Remote', type: 'Full-time', salary: '$120k - $180k + Commission' },
      { title: 'Solutions Engineer', location: 'Remote', type: 'Full-time', salary: '$130k - $180k' },
    ],
  },
  {
    department: 'Customer Success',
    positions: [
      { title: 'Customer Success Manager', location: 'Remote', type: 'Full-time', salary: '$100k - $150k' },
      { title: 'Implementation Specialist', location: 'Remote', type: 'Full-time', salary: '$90k - $130k' },
    ],
  },
];

const process = [
  { step: '01', title: 'Apply', description: 'Submit your application and resume. We review every application personally.' },
  { step: '02', title: 'Screen', description: 'A 30-minute call with our recruiting team to learn about your background.' },
  { step: '03', title: 'Interview', description: '2-3 interviews with team members. Skills and culture fit assessment.' },
  { step: '04', title: 'Offer', description: 'Extended a competitive offer with equity. We move fast!' },
];

export default function CareersPage() {
  return (
    <main>
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="page-title">
            Join Our <span className="gradient-text">Team</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="page-subtitle">
            Build the future of AI automation with the best team in the industry. We are looking for exceptional talent to join our mission.
          </motion.p>
        </div>
      </section>

      <section style={{ padding: '60px 0', background: '#080E1C', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px', textAlign: 'center' }}>
            {[
              { value: '50+', label: 'Team Members' },
              { value: '15+', label: 'Countries' },
              { value: '100%', label: 'Remote' },
              { value: '$5M+', label: 'Raised' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div style={{ fontSize: '42px', fontWeight: 800, color: '#00D4FF', fontFamily: "'Syne', sans-serif" }}>{stat.value}</div>
                <div style={{ fontSize: '14px', color: '#94A3B8' }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Work at <span className="gradient-text">Netwit</span></h2>
            <p className="section-subtitle">We are building something extraordinary. Here is what makes Netwit a great place to work.</p>
          </div>
          <div className="grid-3">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ background: '#080E1C', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '32px' }}
              >
                <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: 'rgba(0,212,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  <benefit.icon size={28} style={{ color: '#00D4FF' }} />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px', color: '#fff' }}>{benefit.title}</h3>
                <p style={{ fontSize: '14px', color: '#94A3B8', lineHeight: 1.7 }}>{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '100px 0', background: '#080E1C' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Hiring <span className="gradient-text">Process</span></h2>
            <p className="section-subtitle">We move fast and respect your time. Here is what to expect.</p>
          </div>
          <div className="grid-4">
            {process.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ position: 'relative' }}
              >
                <div style={{ fontSize: '56px', fontWeight: 800, fontFamily: "'Syne', sans-serif", color: 'rgba(0,212,255,0.1)', lineHeight: 1, marginBottom: '12px' }}>{step.step}</div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px', color: '#fff' }}>{step.title}</h3>
                <p style={{ fontSize: '14px', color: '#94A3B8', lineHeight: 1.6 }}>{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Open <span className="gradient-text">Positions</span></h2>
            <p className="section-subtitle">Find your next role at Netwit. We are hiring across all departments.</p>
          </div>

          {openPositions.map((dept, deptIndex) => (
            <div key={deptIndex} style={{ marginBottom: '48px' }}>
              <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#fff', marginBottom: '24px' }}>{dept.department}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {dept.positions.map((position, posIndex) => (
                  <motion.div
                    key={posIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: posIndex * 0.05 }}
                    style={{
                      background: '#080E1C',
                      border: '1px solid rgba(255,255,255,0.06)',
                      borderRadius: '16px',
                      padding: '24px 32px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '16px',
                    }}
                  >
                    <div>
                      <h4 style={{ fontSize: '18px', fontWeight: 600, color: '#fff', marginBottom: '8px' }}>{position.title}</h4>
                      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#64748B' }}>
                          <MapPin size={14} /> {position.location}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#64748B' }}>
                          <Clock size={14} /> {position.type}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#00D4FF' }}>
                          <DollarSign size={14} /> {position.salary}
                        </span>
                      </div>
                    </div>
                    <button className="btn btn-primary btn-sm">
                      Apply Now <ArrowRight size={16} />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '80px 0', background: '#080E1C', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: '16px' }}>Do not See the Right Role?</h2>
          <p style={{ fontSize: '18px', color: '#94A3B8', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>
            We are always looking for exceptional talent. Send us your resume and we will reach out when the right position opens up.
          </p>
          <Link href="/contact" className="btn btn-primary btn-lg">
            Submit Your Resume <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
}
