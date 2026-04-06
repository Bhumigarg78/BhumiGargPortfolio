import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, CheckCircle } from 'lucide-react';

const LinkedinIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // Web3Forms API Endpoint
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE";

    const payload = {
      ...formData,
      access_key: accessKey,
      from_name: formData.name,
      subject: `New Portfolio Message: ${formData.subject || 'No Subject'}`
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setError(result.message || "Failed to send message. Please try again.");
      }
    } catch (err) {
      setError("Connect error. Please check your internet or try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactCards = [
    {
      icon: <Mail size={22} />,
      label: 'Email',
      value: 'bhumigarg704@gmail.com',
      href: 'mailto:bhumigarg704@gmail.com',
      color: 'var(--primary)',
    },
    {
      icon: <Phone size={22} />,
      label: 'Phone',
      value: '+91 78794 34091',
      href: 'tel:+917879434091',
      color: 'var(--secondary)',
    },
    {
      icon: <LinkedinIcon />,
      label: 'LinkedIn',
      value: 'bhumi-garg-72732428a',
      href: 'https://www.linkedin.com/in/bhumi-garg-72732428a',
      color: 'var(--accent)',
    },
  ];

  return (
    <section id="contact" className="contact-wrap" style={{ padding: '50px 24px', maxWidth: '1280px', margin: '0 auto' }}>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ textAlign: 'center', marginBottom: '80px' }}
      >
        <h2 className="outfit" style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '16px' }}>
          Get In <span className="grad-text">Touch.</span>
        </h2>
        <div style={{ width: '60px', height: '3px', margin: '0 auto 20px', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', borderRadius: '99px' }} />
        <p style={{ color: 'var(--text-muted)', maxWidth: '520px', margin: '0 auto', lineHeight: 1.8 }}>
          I'm always open to new opportunities, collaborations, or even just a quick chat. Feel free to reach out!
        </p>
      </motion.div>

      <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 'clamp(24px, 5vw, 48px)', maxWidth: '1100px', margin: '0 auto', width: '100%' }}>

        {/* Contact Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {contactCards.map((card, idx) => (
            <motion.a
              key={idx}
              href={card.href}
              target={card.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="contact-info-card"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              style={{ textDecoration: 'none', display: 'block', cursor: 'pointer' }}
            >
              <div className="contact-icon-wrap" style={{ color: card.color, borderColor: `${card.color}30`, background: `${card.color}12` }}>
                {card.icon}
              </div>
              <p style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-muted)', marginBottom: '6px' }}>
                {card.label}
              </p>
              <h4 className="outfit" style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text)', wordBreak: 'break-all' }}>
                {card.value}
              </h4>
            </motion.a>
          ))}

          {/* Social CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            style={{ padding: '28px', borderRadius: '24px', background: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(59,130,246,0.08))', border: '1px solid rgba(139,92,246,0.2)', textAlign: 'center' }}
          >
            <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '16px' }}>
              Based in Bhopal, India 🇮🇳
            </p>
            <div className="grad-text outfit" style={{ fontSize: '18px', fontWeight: 900 }}>
              Open to Work
            </div>
            <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '6px' }}>
              Internships · Full-time · Freelance
            </p>
          </motion.div>
        </div>

        {/* Contact Form */}
        <motion.div
          className="form-wrap"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '20px', padding: '60px 0' }}
            >
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16,185,129,0.12)', border: '2px solid rgba(16,185,129,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                <CheckCircle size={40} />
              </div>
              <h3 className="outfit" style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text)' }}>Message Sent!</h3>
              <p style={{ color: 'var(--text-muted)', textAlign: 'center', maxWidth: '300px' }}>
                Thanks for reaching out. I'll get back to you within 24 hours.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form" style={{ gap: '24px' }}>
              <h3 className="outfit" style={{ gridColumn: '1 / -1', fontSize: '24px', fontWeight: 800, marginBottom: '8px', color: 'var(--text)' }}>
                Send a Message
              </h3>

              {[
                { label: 'Full Name', name: 'name', placeholder: 'Bhumi Garg', type: 'text', span: false },
                { label: 'Email Address', name: 'email', placeholder: 'email@example.com', type: 'email', span: false },
                { label: 'Subject', name: 'subject', placeholder: 'Project Discussion', type: 'text', span: true },
              ].map((field) => (
                <div key={field.name} className="form-field" style={{ gridColumn: field.span ? '1 / -1' : undefined }}>
                  <label className="form-label">{field.label}</label>
                  <input
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    required
                    value={formData[field.name as keyof typeof formData]}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              ))}

              <div className="form-field" style={{ gridColumn: '1 / -1' }}>
                <label className="form-label">Message</label>
                <textarea
                  rows={5}
                  name="message"
                  placeholder="Tell me about your project or opportunity..."
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="form-input"
                  style={{ resize: 'none' }}
                />
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ gridColumn: '1 / -1', padding: '12px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '12px', color: '#ef4444', fontSize: '13px', textAlign: 'center' }}
                >
                  {error}
                </motion.div>
              )}

              <motion.button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
                style={{ gridColumn: '1 / -1', justifyContent: 'center', padding: '18px', fontSize: '14px', opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
                whileHover={isSubmitting ? {} : { scale: 1.02 }}
                whileTap={isSubmitting ? {} : { scale: 0.98 }}
              >
                {isSubmitting ? (
                  <>Processing...</>
                ) : (
                  <><Send size={18} /> Send Message</>
                )}
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>

      {/* Responsive overrides */}
      <style>{`
        @media (max-width: 900px) {
          #contact > div:last-of-type > div:last-child { grid-column: 1 / -1; }
          #contact > div:last-of-type { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default Contact;
