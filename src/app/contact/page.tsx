'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <main>
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="page-title">
            Get in <span className="gradient-text">Touch</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="page-subtitle">
            Ready to transform your business with AI? Let us talk.
          </motion.p>
        </div>
      </section>

      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
            <div>
              <h2 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '24px', color: '#fff' }}>Let us Start a Conversation</h2>
              <p style={{ fontSize: '16px', color: '#94A3B8', lineHeight: 1.8, marginBottom: '40px' }}>
                Whether you are ready to get started or just want to learn more about how AI automation can help your business, we are here to help.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(0,212,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mail size={24} style={{ color: '#00D4FF' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', color: '#64748B' }}>Email</div>
                    <div style={{ fontSize: '16px', color: '#fff' }}>sales@netwit.ca</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(0,212,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Phone size={24} style={{ color: '#00D4FF' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', color: '#64748B' }}>Phone</div>
                    <div style={{ fontSize: '16px', color: '#fff' }}>+1 (604) 722-9996</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(0,212,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MapPin size={24} style={{ color: '#00D4FF' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', color: '#64748B' }}>Location</div>
                    <div style={{ fontSize: '16px', color: '#fff' }}>Vancouver, BC, Canada</div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ background: '#080E1C', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px', padding: '40px' }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(0,212,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                    <CheckCircle size={40} style={{ color: '#00D4FF' }} />
                  </div>
                  <h3 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '12px', color: '#fff' }}>Message Sent!</h3>
                  <p style={{ fontSize: '16px', color: '#94A3B8' }}>We will get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#fff', marginBottom: '8px' }}>First Name</label>
                      <input type="text" required placeholder="John" style={{ width: '100%', padding: '14px 18px', background: '#03060F', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '10px', color: '#fff', fontSize: '15px' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#fff', marginBottom: '8px' }}>Last Name</label>
                      <input type="text" required placeholder="Doe" style={{ width: '100%', padding: '14px 18px', background: '#03060F', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '10px', color: '#fff', fontSize: '15px' }} />
                    </div>
                  </div>
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#fff', marginBottom: '8px' }}>Email</label>
                    <input type="email" required placeholder="john@company.com" style={{ width: '100%', padding: '14px 18px', background: '#03060F', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '10px', color: '#fff', fontSize: '15px' }} />
                  </div>
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#fff', marginBottom: '8px' }}>Company</label>
                    <input type="text" required placeholder="Your Company" style={{ width: '100%', padding: '14px 18px', background: '#03060F', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '10px', color: '#fff', fontSize: '15px' }} />
                  </div>
                  <div style={{ marginBottom: '32px' }}>
                    <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#fff', marginBottom: '8px' }}>Message</label>
                    <textarea required placeholder="Tell us about your project..." rows={5} style={{ width: '100%', padding: '14px 18px', background: '#03060F', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '10px', color: '#fff', fontSize: '15px', resize: 'vertical' }} />
                  </div>
                  <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.7 : 1 }}>
                    {loading ? 'Sending...' : 'Send Message'} <Send size={18} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
