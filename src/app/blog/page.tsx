'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Calendar, User } from 'lucide-react';

const posts = [
  {
    title: 'The Future of AI in Sales: 5 Trends to Watch in 2026',
    excerpt: 'Discover the latest trends in AI sales automation and how they will transform your business in the coming year.',
    category: 'AI Trends',
    author: 'Alex Thompson',
    date: 'Feb 15, 2026',
    color: '#00D4FF',
    href: '#',
  },
  {
    title: 'How Agentic AI is Revolutionizing Customer Support',
    excerpt: 'Learn how autonomous AI agents are changing the customer support landscape and reducing costs by up to 70%.',
    category: 'Case Studies',
    author: 'Sarah Chen',
    date: 'Feb 10, 2026',
    color: '#7B2FFF',
    href: '#',
  },
  {
    title: 'A Complete Guide to Implementing AI in Your Business',
    excerpt: 'Step-by-step guide to successfully implementing AI solutions in your organization without disrupting operations.',
    category: 'Implementation',
    author: 'Michael Rodriguez',
    date: 'Feb 5, 2026',
    color: '#0066FF',
    href: '#',
  },
  {
    title: 'The ROI of AI Automation: Real Numbers from Real Companies',
    excerpt: 'We analyze the actual return on investment from companies that have implemented AI automation solutions.',
    category: 'Analytics',
    author: 'David Park',
    date: 'Jan 28, 2026',
    color: '#00FFD1',
    href: '#',
  },
  {
    title: 'Top 10 Use Cases for AI Agents in 2026',
    excerpt: 'Explore the most effective use cases for autonomous AI agents across different business functions.',
    category: 'AI Trends',
    author: 'Lisa Wang',
    date: 'Jan 20, 2026',
    color: '#FF6B6B',
    href: '#',
  },
  {
    title: 'Building a Successful AI Strategy: Lessons from the Pros',
    excerpt: 'Expert insights on creating an AI strategy that delivers measurable business results.',
    category: 'Strategy',
    author: 'James Wilson',
    date: 'Jan 15, 2026',
    color: '#F59E0B',
    href: '#',
  },
];

export default function BlogPage() {
  return (
    <main>
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="page-title">
            Our <span className="gradient-text">Blog</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="page-subtitle">
            Insights, guides, and news about AI automation
          </motion.p>
        </div>
      </section>

      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div className="grid-3" style={{ gap: '24px' }}>
            {posts.map((post, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ background: '#080E1C', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px', overflow: 'hidden' }} className="card">
                <div style={{ height: '8px', background: post.color }} />
                <div style={{ padding: '32px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <span style={{ padding: '4px 10px', background: `${post.color}15`, borderRadius: '20px', fontSize: '11px', fontWeight: 600, color: post.color }}>{post.category}</span>
                  </div>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px', color: '#fff', lineHeight: 1.4 }}>{post.title}</h3>
                  <p style={{ fontSize: '14px', color: '#94A3B8', lineHeight: 1.7, marginBottom: '20px' }}>{post.excerpt}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#64748B' }}>
                      <User size={14} /> {post.author}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#64748B' }}>
                      <Calendar size={14} /> {post.date}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0', background: '#080E1C', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: '16px' }}>Want to Stay Updated?</h2>
          <p style={{ fontSize: '18px', color: '#94A3B8', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>Subscribe to our newsletter for the latest insights on AI automation.</p>
          <Link href="/contact" className="btn btn-primary btn-lg">Subscribe Now <ArrowRight size={20} /></Link>
        </div>
      </section>
    </main>
  );
}
