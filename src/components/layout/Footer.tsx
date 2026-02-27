'use client';

import Link from 'next/link';
import { Linkedin, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const services = [
  { name: 'Agentic Workflow Design', href: '/services/agentic-workflow-design' },
  { name: 'AI Sales Development', href: '/services/ai-sales-development' },
  { name: 'Marketing Automation', href: '/services/marketing-automation' },
  { name: 'Lead Generation', href: '/services/lead-generation' },
  { name: 'Conversational AI', href: '/services/conversational-ai' },
  { name: 'CRM Automation', href: '/services/crm-automation' },
];

const industries = [
  { name: 'SaaS', href: '/industries' },
  { name: 'Finance', href: '/industries' },
  { name: 'Healthcare', href: '/industries' },
  { name: 'E-commerce', href: '/industries' },
  { name: 'Manufacturing', href: '/industries' },
  { name: 'Real Estate', href: '/industries' },
];

const company = [
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
  { name: 'Blog', href: '/blog' },
  { name: 'Case Studies', href: '/case-studies' },
  { name: 'How It Works', href: '/how-it-works' },
];

export default function Footer() {
  return (
    <footer style={{
      background: '#080E1C',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '80px 0 40px',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr repeat(3, 1fr)',
          gap: '48px',
          marginBottom: '60px',
        }}>
          {/* Brand */}
          <div>
            <Link href="/" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: '20px',
              color: '#fff',
              marginBottom: '16px',
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'linear-gradient(135deg, #00D4FF, #7B2FFF)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '18px',
                color: '#000',
              }}>N</div>
              <span>Netwit</span>
            </Link>
            <p style={{
              fontSize: '14px',
              color: '#94A3B8',
              lineHeight: 1.7,
              marginBottom: '24px',
              maxWidth: '300px',
            }}>
              Deploy intelligent multi-agent systems that autonomously handle your sales, marketing, and operations — 24/7.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a href="https://linkedin.com/company/netwit" target="_blank" rel="noopener noreferrer" style={{
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#03060F',
                borderRadius: '10px',
                color: '#94A3B8',
                transition: 'all 0.2s',
              }}>
                <Linkedin size={18} />
              </a>
              <a href="https://twitter.com/netwit" target="_blank" rel="noopener noreferrer" style={{
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#03060F',
                borderRadius: '10px',
                color: '#94A3B8',
                transition: 'all 0.2s',
              }}>
                <Twitter size={18} />
              </a>
              <a href="https://youtube.com/netwit" target="_blank" rel="noopener noreferrer" style={{
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#03060F',
                borderRadius: '10px',
                color: '#94A3B8',
                transition: 'all 0.2s',
              }}>
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{
              fontSize: '16px',
              fontWeight: 600,
              color: '#fff',
              marginBottom: '20px',
            }}>Services</h4>
            <ul style={{ listStyle: 'none' }}>
              {services.map((item, i) => (
                <li key={i} style={{ marginBottom: '12px' }}>
                  <Link href={item.href} style={{
                    fontSize: '14px',
                    color: '#94A3B8',
                    transition: 'color 0.2s',
                  }}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 style={{
              fontSize: '16px',
              fontWeight: 600,
              color: '#fff',
              marginBottom: '20px',
            }}>Industries</h4>
            <ul style={{ listStyle: 'none' }}>
              {industries.map((item, i) => (
                <li key={i} style={{ marginBottom: '12px' }}>
                  <Link href={item.href} style={{
                    fontSize: '14px',
                    color: '#94A3B8',
                    transition: 'color 0.2s',
                  }}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 style={{
              fontSize: '16px',
              fontWeight: 600,
              color: '#fff',
              marginBottom: '20px',
            }}>Company</h4>
            <ul style={{ listStyle: 'none' }}>
              {company.map((item, i) => (
                <li key={i} style={{ marginBottom: '12px' }}>
                  <Link href={item.href} style={{
                    fontSize: '14px',
                    color: '#94A3B8',
                    transition: 'color 0.2s',
                  }}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div style={{
          paddingTop: '32px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '14px', color: '#64748B' }}>
              &copy; {new Date().getFullYear()} Netwit. All rights reserved.
            </span>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '14px', color: '#64748B' }}>
              <Mail size={14} /> sales@netwit.ca
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '14px', color: '#64748B' }}>
              <Phone size={14} /> +1 (604) 722-9996
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '14px', color: '#64748B' }}>
            <MapPin size={14} /> Vancouver, BC, Canada
          </div>
        </div>
      </div>
    </footer>
  );
}
