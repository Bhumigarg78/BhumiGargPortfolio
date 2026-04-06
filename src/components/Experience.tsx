import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, GraduationCap } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      role: 'MERN Stack Intern',
      company: 'BeanGate IT Solution Pvt.Ltd',
      period: '2024 – Present',
      location: 'Madhya Pradesh, India',
      description: 'Hands-on experience in building robust web applications using MongoDB, Express, React, and Node.js. Focus on API integration, responsive design, and end-to-end project development.',
      icon: <Briefcase size={18} />,
      type: 'work',
      color: 'var(--primary)',
      colorRgb: '99,102,241',
      skills: ['MongoDB', 'Express', 'React', 'Node.js', 'REST APIs'],
    },
    {
      role: 'Java Programming Intern',
      company: 'CodeSoft',
      period: '2023 – 2024',
      location: 'Remote',
      description: 'Focused on core Java programming, OOP concepts, data structures, and writing efficient, scalable code. Completed professional tasks and real-world exercises in a remote environment.',
      icon: <Briefcase size={18} />,
      type: 'work',
      color: '#38bdf8',
      colorRgb: '56,189,248',
      skills: ['Java', 'OOP', 'Data Structures', 'Algorithms'],
    },
    {
      role: 'B.Tech — Computer Science',
      company: 'SIRT Bhopal (RGPV University)',
      period: '2022 – 2026',
      location: 'Bhopal, India',
      description: 'Pursuing a Bachelor of Technology in Computer Science. Building real-world MERN stack projects while maintaining strong academic fundamentals in algorithms, DBMS, and software engineering.',
      icon: <GraduationCap size={18} />,
      type: 'education',
      color: '#10b981',
      colorRgb: '16,185,129',
      skills: ['DBMS', 'Algorithms', 'Software Engg', 'Web Dev'],
    },
  ];

  return (
    <section id="experience" style={{ padding: '80px 24px', maxWidth: '1280px', margin: '0 auto', position: 'relative' }}>

      {/* Decorative BG */}
      <div style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(99,102,241,0.05), transparent 70%)', borderRadius: '50%', pointerEvents: 'none', filter: 'blur(80px)' }} />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ textAlign: 'center', marginBottom: '80px' }}
      >
        <span style={{
          display: 'inline-block',
          fontSize: '10px', fontWeight: 800,
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: 'var(--primary)',
          background: 'rgba(99,102,241,0.08)',
          border: '1px solid rgba(99,102,241,0.2)',
          padding: '6px 18px', borderRadius: '99px',
          marginBottom: '20px',
        }}>
          Career & Education
        </span>
        <h2 className="outfit" style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, letterSpacing: '-0.04em', marginBottom: '16px' }}>
          My <span className="grad-text">Journey.</span>
        </h2>
        <div style={{ width: '60px', height: '3px', margin: '0 auto 20px', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', borderRadius: '99px' }} />
        <p style={{ color: 'var(--text-muted)', maxWidth: '480px', margin: '0 auto', lineHeight: 1.8 }}>
          A growing timeline of professional experience, internships, and academic excellence.
        </p>
      </motion.div>

      {/* Timeline — Vertical Center Line + Cards */}
      <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto' }}>
        
        {/* Vertical line — hidden on mobile via CSS */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          className="timeline-vline"
          style={{
            position: 'absolute',
            left: '50%',
            top: 0, bottom: 0,
            width: '1px',
            background: 'linear-gradient(to bottom, transparent, rgba(99,102,241,0.4) 15%, rgba(99,102,241,0.4) 85%, transparent)',
            transformOrigin: 'top',
          }}
        />

        {/* Inline responsive rules */}
        <style>{`
          @media (max-width: 768px) {
            .timeline-vline { display: none !important; }
            .timeline-dot-center { display: none !important; }
            .timeline-entry {
              padding-left: 0 !important;
              padding-right: 0 !important;
              justify-content: center !important;
              margin-bottom: 20px !important;
            }
            .timeline-card {
              max-width: 100% !important;
              width: 100% !important;
            }
          }
        `}</style>

        {experiences.map((exp, idx) => {
          const isLeft = idx % 2 === 0;
          return (
            <motion.div
              key={idx}
              className="timeline-entry"
              initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 80, damping: 20, delay: idx * 0.12 }}
              style={{
                display: 'flex',
                justifyContent: isLeft ? 'flex-end' : 'flex-start',
                paddingLeft: isLeft ? 0 : '55%',
                paddingRight: isLeft ? '55%' : 0,
                marginBottom: '40px',
                position: 'relative',
              }}
            >
              {/* Center Dot */}
              <motion.div
                className="timeline-dot-center"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.12 + 0.2, type: 'spring', bounce: 0.5 }}
                style={{
                  position: 'absolute',
                  left: 'calc(50% - 10px)',
                  top: '28px',
                  width: '20px', height: '20px',
                  borderRadius: '50%',
                  background: exp.color,
                  boxShadow: `0 0 0 4px rgba(${exp.colorRgb},0.15), 0 0 20px rgba(${exp.colorRgb},0.4)`,
                  zIndex: 2,
                }}
              />

              {/* Card */}
              <motion.div
                className="timeline-card"
                whileHover={{ y: -6, boxShadow: `0 20px 50px rgba(${exp.colorRgb},0.15)` }}
                transition={{ duration: 0.3 }}
                style={{
                  background: 'rgba(15, 23, 42, 0.6)',
                  border: `1px solid rgba(${exp.colorRgb},0.15)`,
                  borderRadius: '20px',
                  padding: '28px 32px',
                  width: '100%',
                  maxWidth: '380px',
                  position: 'relative',
                  overflow: 'hidden',
                  backdropFilter: 'blur(12px)',
                }}
              >
                {/* Top color accent bar */}
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0,
                  height: '2px',
                  background: `linear-gradient(90deg, ${exp.color}, transparent)`,
                }} />

                {/* Icon + Role */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '16px' }}>
                  <div style={{
                    width: '40px', height: '40px', flexShrink: 0,
                    borderRadius: '12px',
                    background: `rgba(${exp.colorRgb},0.1)`,
                    border: `1px solid rgba(${exp.colorRgb},0.2)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: exp.color,
                  }}>
                    {exp.icon}
                  </div>
                  <div>
                    <h3 className="outfit" style={{ fontSize: '17px', fontWeight: 900, color: 'white', marginBottom: '4px', letterSpacing: '-0.02em' }}>
                      {exp.role}
                    </h3>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: exp.color }}>
                      {exp.company}
                    </div>
                  </div>
                </div>

                {/* Meta: Period + Location */}
                <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                    <Calendar size={11} /> {exp.period}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                    <MapPin size={11} /> {exp.location}
                  </div>
                </div>

                {/* Description */}
                <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '20px' }}>
                  {exp.description}
                </p>

                {/* Skill chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {exp.skills.map(s => (
                    <span key={s} style={{
                      fontSize: '9px', fontWeight: 800,
                      textTransform: 'uppercase', letterSpacing: '0.08em',
                      color: exp.color,
                      background: `rgba(${exp.colorRgb},0.08)`,
                      border: `1px solid rgba(${exp.colorRgb},0.15)`,
                      padding: '4px 10px', borderRadius: '6px',
                    }}>{s}</span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          );
        })}

        {/* Timeline End Dot */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, type: 'spring', bounce: 0.5 }}
          style={{
            width: '12px', height: '12px',
            borderRadius: '50%',
            background: 'rgba(99,102,241,0.4)',
            margin: '0 auto',
            boxShadow: '0 0 20px rgba(99,102,241,0.3)',
          }}
        />
      </div>
    </section>
  );
};

export default Experience;
