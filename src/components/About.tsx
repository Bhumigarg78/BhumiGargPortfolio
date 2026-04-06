import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ExternalLink } from 'lucide-react';

const CustomGhIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const About: React.FC = () => {
  const highlights = [
    'Full Stack Developer (MERN Stack)',
    'Currently Interning at BeanGate IT Solution',
    'B.Tech CS — SIRT Bhopal (RGPV)',
    'SEO & Digital Marketing Specialist',
    'Expert in Responsive Web Design',
    'Java & JavaScript Enthusiast',
  ];

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="about" className="about-section" style={{ padding: '50px 24px', maxWidth: '1280px', margin: '0 auto' }}>
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="section-heading"
        style={{ marginBottom: '80px' }}
      >
        <h2 className="outfit" style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '16px' }}>
          About <span className="grad-text">Me.</span>
        </h2>
        <div className="divider" style={{ width: '60px', height: '3px', margin: '0 auto 20px', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', borderRadius: '99px' }} />
        <p style={{ color: 'var(--text-muted)', maxWidth: '520px', margin: '0 auto' }}>
          Passionate developer crafting meaningful digital experiences with precision and creativity.
        </p>
      </motion.div>

      <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'clamp(32px, 5vw, 80px)', alignItems: 'center', width: '100%' }}>

        {/* Left: Avatar */}
        <motion.div
          initial={{ opacity: 0, x: -60, rotateY: -20, rotateX: 10 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0, rotateX: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, type: 'spring', bounce: 0.3 }}
          whileHover={{ scale: 1.02, rotateY: -8, rotateX: 4, zIndex: 10 }}
          style={{ position: 'relative', width: '100%', maxWidth: '420px', justifySelf: 'center', perspective: '1200px', transformStyle: 'preserve-3d' }}
        >
          <div className="about-image-wrap glass" style={{ padding: '12px' }}>
            <img
              src="/About.png"
              alt="Bhumi Garg"
              className="about-img"
              style={{ borderRadius: '24px', background: 'var(--surface-2)', aspectRatio: '3/4', width: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Orbital Badge - Shifted slightly for safe margin */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, type: 'spring' }}
            style={{
              position: 'absolute',
              bottom: '10px',
              right: '10px',
              zIndex: 5,
              padding: '16px 24px',
              background: 'rgba(15, 23, 42, 0.85)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(99,102,241,0.3)',
              borderRadius: '24px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05)',
              textAlign: 'center',
            }}
          >
            <div className="grad-text outfit" style={{ fontSize: '26px', fontWeight: 900, lineHeight: 1 }}>Intern</div>
            <div style={{ fontSize: '9px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-muted)', marginTop: '4px' }}>BeanGate IT</div>
          </motion.div>

          {/* Decorative corner glow */}
          <div style={{ position: 'absolute', top: '-30px', left: '-30px', width: '180px', height: '180px', background: 'radial-gradient(circle, rgba(139,92,246,0.15), transparent)', borderRadius: '50%', pointerEvents: 'none' }} />
        </motion.div>

        {/* Right: Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <h2 className="outfit" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: '24px' }}>
            Crafting Digital <br />
            <span className="grad-text">Perfection.</span>
          </h2>

          <div style={{ width: '60px', height: '3px', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', borderRadius: '99px', marginBottom: '28px' }} />

          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.9, marginBottom: '36px' }}>
            Hi, I'm <strong style={{ color: 'var(--text)' }}>Bhumi Garg</strong>, a Full Stack Developer and SEO Specialist pursuing my B.Tech at SIRT Bhopal. I'm passionate about building high-performance web applications using the <strong style={{ color: 'var(--primary)' }}>MERN stack</strong> and helping brands grow through digital marketing.
          </p>

          {/* Highlight items */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="about-info-grid"
            style={{ marginBottom: '40px' }}
          >
            {highlights.map((item) => (
              <motion.div key={item} variants={itemVariants} className="highlight-item">
                <CheckCircle2 size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>{item}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a href="#contact" className="btn btn-primary">Hire Me</a>
            <a
              href="https://github.com/Bhumigarg78/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <CustomGhIcon /> GitHub <ExternalLink size={14} style={{ opacity: 0.5 }} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
