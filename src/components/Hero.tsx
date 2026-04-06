import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, MessageSquare } from 'lucide-react';
import avatarImg from '../assets/avatar.png';

/* ── Floating 3D Shapes rendered in CSS/SVG ───────────────────────── */
const FloatingCube = ({ style }: { style: React.CSSProperties }) => (
  <motion.div
    style={{
      width: '60px', height: '60px',
      border: '1.5px solid rgba(99,102,241,0.35)',
      borderRadius: '8px',
      position: 'absolute',
      background: 'rgba(99,102,241,0.04)',
      backdropFilter: 'blur(4px)',
      ...style,
    }}
    animate={{
      rotateX: [0, 360],
      rotateY: [0, 180, 360],
      rotateZ: [0, 45, 0],
      y: [0, -20, 0],
    }}
    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
  />
);

const FloatingRing = ({ style, size = 80 }: { style: React.CSSProperties; size?: number }) => (
  <motion.div
    style={{
      width: size, height: size,
      border: `1.5px solid rgba(56,189,248,0.25)`,
      borderRadius: '50%',
      position: 'absolute',
      ...style,
    }}
    animate={{
      rotateX: [60, 60],
      rotateY: [0, 360],
      scale: [1, 1.1, 1],
    }}
    transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
  />
);

const FloatingDot = ({ style }: { style: React.CSSProperties }) => (
  <motion.div
    style={{
      width: '8px', height: '8px',
      borderRadius: '50%',
      background: 'rgba(99,102,241,0.6)',
      position: 'absolute',
      boxShadow: '0 0 12px rgba(99,102,241,0.8)',
      ...style,
    }}
    animate={{
      y: [0, -30, 0],
      opacity: [0.4, 1, 0.4],
      scale: [1, 1.5, 1],
    }}
    transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, ease: 'easeInOut' }}
  />
);

const Hero: React.FC = () => {
  return (
    <section id="home" className="hero-section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '100px', position: 'relative', overflow: 'hidden' }}>

      {/* Grid Background */}
      <div className="bg-grid" />

      {/* ── DEEP 3D Background Layer ─────────────────────────────────── */}
      <div style={{ position: 'absolute', inset: 0, perspective: '800px', pointerEvents: 'none', zIndex: 0 }}>
        {/* Large slow-rotating gradient sphere */}
        <motion.div
          style={{
            position: 'absolute', top: '-10%', left: '-5%',
            width: '500px', height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 30% 40%, rgba(99,102,241,0.18), rgba(56,189,248,0.08), transparent 70%)',
            filter: 'blur(40px)',
          }}
          animate={{ rotate: [0, 360], scale: [1, 1.15, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          style={{
            position: 'absolute', bottom: '-10%', right: '-5%',
            width: '400px', height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(56,189,248,0.12), transparent 70%)',
            filter: 'blur(50px)',
          }}
          animate={{ rotate: [360, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        />

        {/* Floating 3D geometric shapes */}
        <FloatingCube style={{ top: '15%', left: '5%', transform: 'rotateX(20deg) rotateY(30deg)' }} />
        <FloatingCube style={{ top: '60%', left: '8%', width: '40px', height: '40px', animationDuration: '10s' }} />
        <FloatingCube style={{ top: '25%', right: '6%', width: '50px', height: '50px', borderColor: 'rgba(56,189,248,0.3)' }} />
        <FloatingCube style={{ bottom: '20%', right: '12%', width: '35px', height: '35px' }} />

        <FloatingRing style={{ top: '18%', right: '15%' }} size={90} />
        <FloatingRing style={{ bottom: '25%', left: '4%' }} size={60} />
        <FloatingRing style={{ top: '50%', left: '-2%' }} size={120} />

        {/* Glowing particles */}
        <FloatingDot style={{ top: '20%', left: '25%' }} />
        <FloatingDot style={{ top: '75%', left: '40%' }} />
        <FloatingDot style={{ top: '35%', right: '25%' }} />
        <FloatingDot style={{ bottom: '15%', left: '15%' }} />
        <FloatingDot style={{ top: '10%', right: '35%' }} />

        {/* 3D grid plane at depth  */}
        <motion.div
          style={{
            position: 'absolute', bottom: 0, left: '10%',
            width: '80%', height: '2px',
            background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)',
            filter: 'blur(1px)',
          }}
          animate={{ opacity: [0.3, 0.8, 0.3], scaleX: [0.8, 1, 0.8] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* ── Main content grid ─────────────────────────────────────────── */}
      <div className="section hero-main-grid" style={{ padding: '0 24px', maxWidth: '1280px', margin: '0 auto', zIndex: 1, display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)', gap: '60px', alignItems: 'center', width: '100%' }}>

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -60, rotateY: -10 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 40, rotateX: 10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: 0.2, duration: 0.8, type: 'spring', bounce: 0.3 }}
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.04em', marginBottom: '24px', color: 'var(--text)' }}
            className="outfit"
          >
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85em', fontWeight: 700 }}>Hi, I'm</span> <br />
            <motion.span
              style={{
                background: 'linear-gradient(135deg, #6366f1, #38bdf8, #6366f1)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: 'transparent',
                display: 'inline-block',
                paddingRight: '8px',
                paddingBottom: '12px',
              }}
              animate={{ backgroundPosition: ['0% center', '100% center', '0% center'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            >
              Bhumi Garg
            </motion.span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}
          >
            <motion.span
              style={{ width: '40px', height: '2px', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', borderRadius: '99px', display: 'block' }}
              animate={{ scaleX: [0, 1] }}
              transition={{ delay: 0.5, duration: 0.6 }}
            />
            <span style={{ fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--secondary)' }}>MERN Stack Developer</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '480px', lineHeight: 1.8, marginBottom: '40px' }}
          >
            I craft exceptional digital experiences with modern web technologies. Passionate about building scalable, performant, and beautiful applications.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.65, type: 'spring', bounce: 0.3 }}
            className="stats-box glass"
          >
            {[
              { val: '2+',  label: 'Years Exp.' },
              { val: '15+', label: 'Projects' },
              { val: '10+', label: 'Technologies' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                className="stat-item"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                whileHover={{ scale: 1.05, y: -3 }}
              >
                <div className="stat-val">{s.val}</div>
                <div className="stat-lab">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="hero-btn-container"
          >
            <motion.a
              href="#projects"
              className="btn btn-primary"
              whileHover={{ scale: 1.05, rotateX: 5, y: -3 }}
              whileTap={{ scale: 0.97 }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
            >
              <Rocket size={16} /> View Projects
            </motion.a>
            <motion.a
              href="#contact"
              className="btn btn-outline"
              whileHover={{ scale: 1.05, rotateX: -5, y: -3 }}
              whileTap={{ scale: 0.97 }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
            >
              <MessageSquare size={16} /> Let's Talk
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right: Orbital Avatar — fully 3D ──────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotateX: 20, rotateY: -25 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0, rotateY: 0 }}
          transition={{ delay: 0.3, duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
          whileHover={{ rotateX: 6, rotateY: 12, scale: 1.04 }}
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', perspective: '1000px', transformStyle: 'preserve-3d' }}
        >
          <div className="orbital-container" style={{ width: 'min(420px, 90vw)', height: 'min(420px, 90vw)' }}>
            {/* Spinning rings */}
            <div className="ring ring-1" />
            <div className="ring ring-2" />

            {/* Extra animated 3D ring */}
            <motion.div
              style={{
                position: 'absolute',
                width: '380px', height: '380px',
                borderRadius: '50%',
                border: '1px solid rgba(56,189,248,0.1)',
              }}
              animate={{ rotateZ: [0, 360] }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            />

            {/* Floating tech badges */}
            <motion.div
              className="orbit-icon"
              style={{ top: '8%', right: '2%', color: '#60a5fa', borderColor: 'rgba(96,165,250,0.3)' }}
              animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >React.js</motion.div>

            <motion.div
              className="orbit-icon"
              style={{ bottom: '18%', left: '-8%', color: '#c084fc', borderColor: 'rgba(192,132,252,0.3)' }}
              animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >TypeScript</motion.div>

            <motion.div
              className="orbit-icon"
              style={{ top: '42%', left: '-14%', color: '#4ade80', borderColor: 'rgba(74,222,128,0.3)' }}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >Node.js</motion.div>

            <motion.div
              className="orbit-icon"
              style={{ bottom: '4%', right: '10%', color: '#34d399', borderColor: 'rgba(52,211,153,0.3)' }}
              animate={{ y: [0, 8, 0], rotate: [0, 3, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            >MongoDB</motion.div>

            {/* Avatar */}
            <div className="avatar-glow" />
            <motion.div
              className="avatar-circle"
              animate={{ boxShadow: ['0 0 30px rgba(99,102,241,0.3)', '0 0 60px rgba(99,102,241,0.5)', '0 0 30px rgba(99,102,241,0.3)'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img
                src={avatarImg}
                alt="Bhumi Garg"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}
      >
        <span style={{ fontSize: '9px', fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>SCROLL</span>
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--primary), transparent)' }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;
