import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDone(true);
            setTimeout(onFinish, 700);
          }, 300);
          return 100;
        }
        return prev + Math.random() * 4 + 1;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [onFinish]);

  const rings = [
    { size: 120, border: 'rgba(99,102,241,0.8)',  duration: 3,   shadow: 'rgba(99,102,241,0.6)' },
    { size: 180, border: 'rgba(56,189,248,0.5)',  duration: 4.5, shadow: 'rgba(56,189,248,0.4)' },
    { size: 240, border: 'rgba(99,102,241,0.3)',  duration: 6,   shadow: 'rgba(99,102,241,0.2)' },
    { size: 300, border: 'rgba(56,189,248,0.15)', duration: 8,   shadow: 'rgba(56,189,248,0.1)' },
  ];

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: '#020617',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* ── Deep space particles ─────────────────────────────── */}
          {Array.from({ length: 40 }).map((_, i) => (
            <motion.div
              key={i}
              style={{
                position: 'absolute',
                width: Math.random() * 3 + 1,
                height: Math.random() * 3 + 1,
                borderRadius: '50%',
                background: i % 3 === 0 ? 'rgba(99,102,241,0.8)' : 'rgba(56,189,248,0.6)',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
                y: [0, -(Math.random() * 60 + 20)],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* ── Central 3D orbital system ─────────────────────────── */}
          <div style={{ position: 'relative', width: 'min(320px, 90vw)', height: 'min(320px, 90vw)', marginBottom: '60px' }}>

            {/* Spinning rings with 3D perspective */}
            {rings.map((ring, i) => (
              <motion.div
                key={i}
                style={{
                  position: 'absolute',
                  top: '50%', left: '50%',
                  width: ring.size,
                  height: ring.size,
                  marginLeft: -ring.size / 2,
                  marginTop: -ring.size / 2,
                  borderRadius: '50%',
                  border: `1.5px solid ${ring.border}`,
                  boxShadow: `0 0 20px ${ring.shadow}, inset 0 0 20px ${ring.shadow}`,
                }}
                animate={{
                  rotateX: i % 2 === 0 ? [70, 70] : [30, 30],
                  rotateY: [0, 360],
                  rotateZ: i % 2 === 0 ? [0, 360] : [360, 0],
                }}
                transition={{
                  duration: ring.duration,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            ))}

            {/* Orbiting dot on ring 1 */}
            <motion.div
              style={{
                position: 'absolute',
                top: '50%', left: '50%',
                width: 12, height: 12,
                marginLeft: -6, marginTop: -6,
                borderRadius: '50%',
                background: '#6366f1',
                boxShadow: '0 0 20px #6366f1, 0 0 40px rgba(99,102,241,0.5)',
                transformOrigin: '6px 66px',
              }}
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              style={{
                position: 'absolute',
                top: '50%', left: '50%',
                width: 8, height: 8,
                marginLeft: -4, marginTop: -4,
                borderRadius: '50%',
                background: '#38bdf8',
                boxShadow: '0 0 16px #38bdf8',
                transformOrigin: '4px -92px',
              }}
              animate={{ rotate: [360, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
            />

            {/* Center glowing core */}
            <motion.div
              style={{
                position: 'absolute',
                top: '50%', left: '50%',
                width: 60, height: 60,
                marginLeft: -30, marginTop: -30,
                borderRadius: '50%',
                background: 'radial-gradient(circle, #6366f1, #4f46e5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
              animate={{
                boxShadow: [
                  '0 0 20px rgba(99,102,241,0.6), 0 0 60px rgba(99,102,241,0.3)',
                  '0 0 40px rgba(99,102,241,0.9), 0 0 100px rgba(99,102,241,0.5)',
                  '0 0 20px rgba(99,102,241,0.6), 0 0 60px rgba(99,102,241,0.3)',
                ],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* "BG" initials */}
              <span style={{
                fontFamily: '"Outfit", sans-serif',
                fontSize: '16px', fontWeight: 900,
                color: 'white', letterSpacing: '-0.02em',
              }}>BG</span>
            </motion.div>
          </div>

          {/* ── Name & title ─────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            style={{ textAlign: 'center', marginBottom: '48px' }}
          >
            <motion.h1
              style={{
                fontFamily: '"Outfit", sans-serif',
                fontSize: '2rem', fontWeight: 900,
                letterSpacing: '-0.04em',
                background: 'linear-gradient(135deg, #6366f1, #38bdf8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '8px',
              }}
              animate={{ backgroundPosition: ['0% center', '100% center', '0% center'] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Bhumi Garg
            </motion.h1>
            <p style={{ color: '#8892b0', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase' }}>
              Portfolio Loading
            </p>
          </motion.div>

          {/* ── Progress bar ─────────────────────────────────────── */}
          <div style={{ width: '280px' }}>
            <div style={{
              height: '2px',
              background: 'rgba(255,255,255,0.06)',
              borderRadius: '99px',
              overflow: 'hidden',
              marginBottom: '12px',
            }}>
              <motion.div
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #6366f1, #38bdf8)',
                  borderRadius: '99px',
                  boxShadow: '0 0 10px rgba(99,102,241,0.8)',
                }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: 'easeOut', duration: 0.2 }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '10px', fontWeight: 700, color: '#8892b0', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                Initializing
              </span>
              <span style={{ fontSize: '11px', fontWeight: 900, color: '#6366f1' }}>
                {Math.min(Math.round(progress), 100)}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
