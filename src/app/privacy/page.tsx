'use client';

import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Database, Mail, Phone, MapPin } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <main>
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="page-title">
            Privacy <span className="gradient-text">Policy</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="page-subtitle">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
          </motion.p>
        </div>
      </section>

      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: '48px' }}>
              <p style={{ fontSize: '16px', color: '#94A3B8', lineHeight: 1.8, marginBottom: '24px' }}>
                Last updated: February 27, 2026
              </p>
              <p style={{ fontSize: '16px', color: '#94A3B8', lineHeight: 1.8 }}>
                Netwit Inc. (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates the Netwit website and provides AI automation services. This Privacy Policy describes how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or otherwise interact with us.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              {[
                {
                  icon: Eye,
                  title: 'Information We Collect',
                  content: `We collect information you provide directly to us, such as when you fill out a form, subscribe to our newsletter, or communicate with us. This may include your name, email address, phone number, company name, job title, and any other information you choose to provide.

We also automatically collect certain information when you visit our website, including your IP address, browser type, operating system, access times, and pages viewed.`,
                },
                {
                  icon: Database,
                  title: 'How We Use Your Information',
                  content: `We use the information we collect to:
• Provide, maintain, and improve our services
• Respond to your inquiries and fulfill your requests
• Send you technical notices, updates, and support messages
• Communicate with you about products, services, and events
• Monitor and analyze trends, usage, and activities
• Detect, investigate, and prevent fraudulent transactions and other illegal activities
• Comply with legal obligations`,
                },
                {
                  icon: Lock,
                  title: 'How We Share Your Information',
                  content: `We do not sell your personal information. We may share your information with:
• Service providers who perform services on our behalf (e.g., hosting,数据分析, customer support)
• Business partners with your consent
• Law enforcement or other third parties when required by law or to protect our rights

We require service providers to maintain at least the same level of confidentiality as we provide.`,
                },
                {
                  icon: Shield,
                  title: 'Data Security',
                  content: `We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:

• Encryption of data in transit and at rest
• Regular security assessments
• Access controls and authentication
• Employee training on data protection

No method of transmission over the Internet is 100% secure. We cannot guarantee absolute security.`,
                },
                {
                  icon: Mail,
                  title: 'Your Rights',
                  content: `You have the right to:
• Access the personal information we hold about you
• Request correction of inaccurate personal information
• Request deletion of your personal information
• Opt out of marketing communications
• Request restriction of processing

To exercise these rights, please contact us at privacy@netwit.ca.`,
                },
                {
                  icon: Eye,
                  title: 'Cookies and Tracking Technologies',
                  content: `We use cookies and similar tracking technologies to track activity on our website and hold certain information. Cookies are files with a small amount of data which may include an anonymous unique identifier.

You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our service.`,
                },
              ].map((section, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <section.icon size={24} style={{ color: '#00D4FF' }} />
                    <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#fff' }}>{section.title}</h2>
                  </div>
                  <div style={{ whiteSpace: 'pre-line', fontSize: '15px', color: '#94A3B8', lineHeight: 1.8 }}>
                    {section.content}
                  </div>
                </motion.div>
              ))}
            </div>

            <div style={{ marginTop: '60px', padding: '32px', background: '#080E1C', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#fff', marginBottom: '16px' }}>Contact Us</h3>
              <p style={{ fontSize: '15px', color: '#94A3B8', lineHeight: 1.8, marginBottom: '20px' }}>
                If you have any questions about this Privacy Policy, please contact us:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <a href="mailto:privacy@netwit.ca" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#00D4FF', fontSize: '15px' }}>
                  <Mail size={18} /> privacy@netwit.ca
                </a>
                <a href="tel:+16047229996" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#00D4FF', fontSize: '15px' }}>
                  <Phone size={18} /> +1 (604) 722-9996
                </a>
                <span style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#94A3B8', fontSize: '15px' }}>
                  <MapPin size={18} /> Vancouver, BC, Canada
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
