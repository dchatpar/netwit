'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Plus, Minus, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    category: 'General',
    questions: [
      {
        question: 'What is Netwit and what do you do?',
        answer: 'Netwit is a leading AI automation company based in Vancouver, BC. We design, develop, and deploy intelligent multi-agent systems that autonomously handle sales, marketing, and operations for businesses. Our AI agents work 24/7 to help companies scale faster, reduce costs, and improve efficiency.',
      },
      {
        question: 'How is Netwit different from other AI companies?',
        answer: 'Unlike generic AI providers, Netwit specializes in multi-agent systems tailored to specific business functions. We combine cutting-edge AI technology with deep industry expertise to deliver solutions that actually move the needle on business metrics. Our agents are designed to learn, adapt, and improve over time—delivering compounding value.',
      },
      {
        question: 'What industries do you serve?',
        answer: 'We serve a wide range of industries including SaaS, Finance, Healthcare, E-commerce, Manufacturing, and Real Estate. Our AI solutions are adaptable to any industry, and we have deep expertise in enterprise automation across multiple sectors.',
      },
      {
        question: 'How long does implementation take?',
        answer: 'Implementation timelines vary based on complexity. Simple agent deployments can be live within 2-4 weeks, while enterprise-scale systems typically take 8-12 weeks. We provide a detailed timeline during the discovery phase and keep you updated throughout the process.',
      },
    ],
  },
  {
    category: 'Technology',
    questions: [
      {
        question: 'What technologies do your AI agents use?',
        answer: 'Our agents leverage advanced Large Language Models (LLMs), natural language processing (NLP), machine learning algorithms, and proprietary decision-making frameworks. We use a combination of open-source and enterprise-grade AI models to ensure the best results for your specific use case.',
      },
      {
        question: 'How secure is your AI platform?',
        answer: 'Security is our top priority. We implement bank-level encryption, SOC 2 compliant infrastructure, role-based access controls, and regular security audits. For healthcare and finance clients, we ensure HIPAA and other regulatory compliance. Your data is always encrypted in transit and at rest.',
      },
      {
        question: 'Can your agents integrate with our existing tools?',
        answer: 'Yes! Our AI agents integrate seamlessly with over 200+ tools including Salesforce, HubSpot, Slack, Microsoft 365, Google Workspace, Zapier, and most CRM, marketing, and communication platforms. We also offer custom API integrations for proprietary systems.',
      },
      {
        question: 'How do you handle data privacy?',
        answer: 'We follow strict data privacy protocols. Customer data is never used to train our public models (unless explicitly permitted). We offer on-premise deployment options for organizations with strict data residency requirements. All data processing is documented and compliant with GDPR, CCPA, and other regulations.',
      },
    ],
  },
  {
    category: 'Pricing & ROI',
    questions: [
      {
        question: 'How much does Netwit cost?',
        answer: 'Pricing is customized based on your needs, scale, and complexity. We offer flexible engagement models including per-agent pricing, monthly subscriptions, and enterprise agreements. During our free consultation, we provide a detailed quote tailored to your specific requirements.',
      },
      {
        question: 'What kind of ROI can we expect?',
        answer: 'Our clients typically see 3-5x ROI within the first year. Common results include 50-80% reduction in manual tasks, 200-300% increase in qualified leads, and 40-60% cost savings in operational processes. Actual results vary based on implementation scope and business context.',
      },
      {
        question: 'Is there a free trial?',
        answer: 'Yes, we offer a no-obligation pilot program for qualified businesses. This allows you to experience the power of our AI agents in a limited scope before committing to a full deployment. Contact us to see if your business qualifies.',
      },
      {
        question: 'Do you offer refunds?',
        answer: 'We are confident in our solutions and offer satisfaction guarantees on most engagements. If our agents do not meet agreed-upon performance metrics, we will work to optimize or provide prorated credits. Enterprise clients have customized service level agreements.',
      },
    ],
  },
  {
    category: 'Support',
    questions: [
      {
        question: 'What kind of support do you offer?',
        answer: 'We provide comprehensive support including 24/7 monitoring, dedicated account managers, regular performance reviews, and ongoing optimization. Our support team responds within hours for critical issues and maintains 99.9% uptime SLAs for enterprise clients.',
      },
      {
        question: 'Who manages and maintains the AI agents?',
        answer: 'Our team handles all technical management including updates, maintenance, and optimization. You get a dedicated success team that monitors performance, trains new behaviors, and ensures continuous improvement. Think of us as your AI operations partner.',
      },
      {
        question: 'Can we customize the agents ourselves?',
        answer: 'Absolutely! We provide a no-code dashboard for configuration and customization. For advanced users, we offer API access and custom training capabilities. Our team also provides ongoing fine-tuning based on your feedback and performance data.',
      },
      {
        question: 'What happens if something goes wrong?',
        answer: 'Our agents include robust error handling and fallback mechanisms. If an agent encounters an unfamiliar situation, it can handoff to human team members or flag for review. Our monitoring systems alert us to issues before they impact your business, and we have rapid response protocols.',
      },
    ],
  },
];

export default function FAQPage() {
  const [openFaqs, setOpenFaqs] = useState<Record<string, boolean>>({});

  const toggleFaq = (key: string) => {
    setOpenFaqs(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <main>
      <section className="page-header">
        <div className="page-header-content container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="page-title">
            Frequently Asked <span className="gradient-text">Questions</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="page-subtitle">
            Everything you need to know about Netwit and our AI automation solutions
          </motion.p>
        </div>
      </section>

      <section style={{ padding: '100px 0' }}>
        <div className="container">
          {faqs.map((category, catIndex) => (
            <div key={catIndex} style={{ marginBottom: '80px' }}>
              <h2 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '40px', color: '#fff' }}>
                {category.category}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {category.questions.map((faq, faqIndex) => {
                  const faqKey = `${catIndex}-${faqIndex}`;
                  const isOpen = openFaqs[faqKey];
                  return (
                    <motion.div
                      key={faqIndex}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: faqIndex * 0.05 }}
                      style={{
                        background: '#080E1C',
                        border: `1px solid ${isOpen ? 'rgba(0,212,255,0.3)' : 'rgba(255,255,255,0.06)'}`,
                        borderRadius: '16px',
                        overflow: 'hidden',
                      }}
                    >
                      <button
                        onClick={() => toggleFaq(faqKey)}
                        style={{
                          width: '100%',
                          padding: '24px 32px',
                          background: 'transparent',
                          border: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        <span style={{ fontSize: '18px', fontWeight: 600, color: '#fff' }}>
                          {faq.question}
                        </span>
                        {isOpen ? (
                          <Minus size={24} style={{ color: '#00D4FF', flexShrink: 0 }} />
                        ) : (
                          <Plus size={24} style={{ color: '#64748B', flexShrink: 0 }} />
                        )}
                      </button>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          transition={{ duration: 0.3 }}
                          style={{ padding: '0 32px 24px' }}
                        >
                          <p style={{ fontSize: '15px', color: '#94A3B8', lineHeight: 1.8 }}>
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '80px 0', background: '#080E1C', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(0,212,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <MessageCircle size={40} style={{ color: '#00D4FF' }} />
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: '16px' }}>
            Still Have Questions?
          </h2>
          <p style={{ fontSize: '18px', color: '#94A3B8', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>
            Our team is here to help you understand how AI automation can transform your business.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn btn-primary btn-lg">
              Contact Us <ArrowRight size={20} />
            </Link>
            <a href="tel:+16047229996" className="btn btn-outline btn-lg">
              <Phone size={18} /> +1 (604) 722-9996
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
