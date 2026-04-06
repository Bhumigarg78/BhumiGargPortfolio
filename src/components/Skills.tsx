import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, Database, Cpu, Palette, Box, Layers, Gauge } from 'lucide-react';

const Skills: React.FC = () => {
  const skills = [
    { name: 'React',            icon: <Code2 size={24} />,    level: 92, color: '#60a5fa' },
    { name: 'Java',             icon: <Cpu size={24} />,      level: 85, color: '#fb923c' },
    { name: 'MongoDB',          icon: <Database size={24} />, level: 88, color: '#4ade80' },
    { name: 'Node.js',          icon: <Cpu size={24} />,      level: 84, color: '#34d399' },
    { name: 'Express.js',       icon: <Globe size={24} />,    level: 80, color: '#94a3b8' },
    { name: 'Next.js',          icon: <Box size={24} />,      level: 82, color: '#e2e8f0' },
    { name: 'Tailwind CSS',     icon: <Palette size={24} />,  level: 95, color: '#22d3ee' },
    { name: 'SQL',              icon: <Database size={24} />, level: 75, color: '#60a5fa' },
    { name: 'SEO Optimization', icon: <Gauge size={24} />,    level: 88, color: '#818cf8' },
    { name: 'Digital Marketing',icon: <Globe size={24} />,    level: 82, color: '#f472b6' },
    { name: 'Responsive UI',    icon: <Palette size={24} />,  level: 94, color: '#c084fc' },
    { name: 'Git/GitHub',       icon: <Layers size={24} />,   level: 86, color: '#fb923c' },
  ];

  return (
    <section id="skills" style={{ padding: '50px 24px', maxWidth: '1280px', margin: '0 auto', position: 'relative' }}>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-heading"
        style={{ marginBottom: '80px' }}
      >
        <h2 className="outfit" style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '16px' }}>
          My <span className="grad-text">Expertise.</span>
        </h2>
        <div style={{ width: '60px', height: '3px', margin: '0 auto 20px', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', borderRadius: '99px' }} />
        <p style={{ color: 'var(--text-muted)', maxWidth: '520px', margin: '0 auto' }}>
          Building solutions across the entire MERN stack — from design-centric frontends to scalable backends.
        </p>
      </motion.div>

      {/* Skills Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 140px), 1fr))', 
        gap: 'min(5vw, 20px)', 
        perspective: '1000px',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, rotateX: -30, rotateY: 30, scale: 0.8, y: 20 }}
            whileInView={{ opacity: 1, rotateX: 0, rotateY: 0, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ delay: index * 0.05, type: 'spring', stiffness: 120, damping: 14 }}
            whileHover={{ y: -10, rotateX: 15, rotateY: -15, scale: 1.08, zIndex: 10, boxShadow: '0 20px 40px rgba(99,102,241,0.3)' }}
            className="skill-card"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Icon */}
            <div
              className="skill-icon-wrap"
              style={{ color: skill.color }}
            >
              {skill.icon}
            </div>

            {/* Name + Percentage */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <h3 className="outfit" style={{ fontWeight: 800, fontSize: '15px', color: 'var(--text)' }}>{skill.name}</h3>
              <span style={{ fontSize: '11px', fontWeight: 800, color: skill.color }}>{skill.level}%</span>
            </div>

            {/* Progress Bar */}
            <div className="skill-bar-track">
              <motion.div
                className="skill-bar-fill"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 + 0.3, duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
                style={{ background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})` }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Decorative glow */}
      <div style={{ position: 'absolute', bottom: '-100px', right: '-100px', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(139,92,246,0.07), transparent)', borderRadius: '50%', pointerEvents: 'none' }} />
    </section>
  );
};

export default Skills;
