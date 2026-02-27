'use client';

import { motion } from 'framer-motion';
import { FileText, Shield, Zap, AlertCircle, Mail, Phone, MapPin } from 'lucide-react';

export default function TermsPage() {
  return (
    <main>
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="page-title">
            Terms of <span className="gradient-text">Service</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="page-subtitle">
            Please read these terms carefully before using our services.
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
                These Terms of Service (&quot;Terms&quot;) govern your access to and use of the Netwit website and services. By accessing or using our services, you agree to be bound by these Terms. If you do not agree to these Terms, you may not access or use our services.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              {[
                {
                  icon: FileText,
                  title: '1. Acceptance of Terms',
                  content: `By accessing or using our website, mobile application, or any of our services, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy.

If you are using our services on behalf of a company or other entity, you represent that you have the authority to bind that entity to these Terms, in which case "you" or "your" refers to that entity.`,
                },
                {
                  icon: Zap,
                  title: '2. Description of Services',
                  content: `Netwit provides AI automation services, including but not limited to:
• Multi-agent AI systems for business automation
• Sales and marketing automation
• Customer service solutions
• Workflow optimization
• Related consulting and implementation services

We reserve the right to modify, suspend, or discontinue any part of our services at any time with reasonable notice.`,
                },
                {
                  icon: Shield,
                  title: '3. User Accounts and Registration',
                  content: `To access certain features of our services, you may be required to create an account. You agree to:

• Provide accurate and complete registration information
• Maintain the security of your account credentials
• Promptly update any changes to your information
• Accept responsibility for all activities under your account
• Notify us immediately of any unauthorized access

We reserve the right to suspend or terminate accounts that violate these Terms.`,
                },
                {
                  icon: AlertCircle,
                  title: '4. Acceptable Use',
                  content: `You agree not to use our services to:
• Violate any applicable laws or regulations
• Infringe upon the rights of others
• Transmit harmful, threatening, or illegal content
• Attempt to gain unauthorized access to our systems
• Interfere with the operation of our services
• Use our services for any unlawful purpose

We reserve the right to terminate service for violations of this section.`,
                },
                {
                  icon: FileText,
                  title: '5. Intellectual Property',
                  content: `Our services and all content, features, and functionality are owned by Netwit and are protected by copyright, trademark, and other intellectual property laws.

You may not copy, modify, distribute, sell, or lease any part of our services without our prior written consent. The Netwit name, logo, and all related marks are trademarks of Netwit Inc.

You retain ownership of content you provide to us but grant us a license to use, display, and distribute such content in connection with our services.`,
                },
                {
                  icon: Shield,
                  title: '6. Payment Terms',
                  content: `If you purchase any services from Netwit:
• All fees are stated in USD unless otherwise specified
• Payment is due according to the agreed schedule
• Fees are non-refundable except as expressly stated
• You authorize us to charge the payment method you provide
• Taxes may apply and are your responsibility

We reserve the right to change our fees at any time. Fee changes will be communicated in advance.`,
                },
                {
                  icon: AlertIcon,
                  title: '7. Disclaimer of Warranties',
                  content: `OUR SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.

WE DO NOT WARRANT THAT OUR SERVICES WILL BE UNINTERRUPTED, ERROR-FREE, OR COMPLETELY SECURE.`,
                },
                {
                  icon: Shield,
                  title: '8. Limitation of Liability',
                  content: `TO THE MAXIMUM EXTENT PERMITTED BY LAW, NETWIT SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM OR RELATED TO YOUR USE OF OUR SERVICES.

OUR TOTAL LIABILITY FOR ALL CLAIMS ARISING FROM OR RELATED TO OUR SERVICES SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.`,
                },
                {
                  icon: FileText,
                  title: '9. Indemnification',
                  content: `You agree to indemnify, defend, and hold harmless Netwit and its officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, and expenses (including reasonable legal fees) arising out of or related to:

• Your access to or use of our services
• Your violation of these Terms
• Your violation of any third-party rights
• Content you submit to our services`,
                },
                {
                  icon: Shield,
                  title: '10. Governing Law',
                  content: `These Terms shall be governed by and construed in accordance with the laws of British Columbia, Canada, without regard to its conflict of law provisions.

Any disputes arising under these Terms shall be resolved exclusively in the courts of British Columbia, Canada.`,
                },
              ].map((section, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    {i === 7 ? <AlertIcon size={24} style={{ color: '#00D4FF' }} /> : <section.icon size={24} style={{ color: '#00D4FF' }} />}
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
                If you have any questions about these Terms, please contact us:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <a href="mailto:legal@netwit.ca" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#00D4FF', fontSize: '15px' }}>
                  <Mail size={18} /> legal@netwit.ca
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

function AlertIcon(props: React.ComponentProps<typeof AlertCircle>) {
  return <AlertCircle {...props} />;
}
