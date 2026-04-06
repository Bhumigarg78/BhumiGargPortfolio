import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import avatarImg from '../assets/avatar.png';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`header${isScrolled ? ' scrolled' : ''}`}
        style={{ paddingTop: isScrolled ? '14px' : '24px', paddingBottom: isScrolled ? '14px' : '24px' }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', boxSizing: 'border-box' }}>
          {/* Logo — Girl Avatar */}
          <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <div style={{
              width: '38px', height: '38px',
              borderRadius: '50%',
              padding: '2px',
              background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
              boxShadow: '0 0 14px var(--primary-glow)',
              flexShrink: 0,
            }}>
              <img
                src={avatarImg}
                alt="Bhumi Garg"
                style={{
                  width: '100%', height: '100%',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  display: 'block',
                  border: '2px solid var(--bg)',
                }}
              />
            </div>
            <span className="outfit" style={{ fontSize: '20px', fontWeight: 900, letterSpacing: '-0.03em', color: 'var(--text)' }}>Bhumi<span className="grad-text">.</span></span>
          </a>

          {/* Desktop Nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '36px' }} className="desktop-nav">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="nav-link">{link.name}</a>
            ))}
          </nav>

          {/* CTA + Burger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <a href="#contact" className="btn btn-primary" style={{ padding: '10px 26px', fontSize: '12px', display: 'none' }} id="hire-btn">
              Hire Me
            </a>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              id="burger-btn"
              style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Inline styles for desktop/mobile visibility */}
        <style>{`
          /* Default: desktop nav visible, burger hidden */
          .desktop-nav { display: flex; }
          #hire-btn { display: inline-flex; }
          #burger-btn { display: none; }

          @media (max-width: 767px) {
            .desktop-nav { display: none !important; }
            #hire-btn { display: none !important; }
            #burger-btn { display: flex !important; align-items: center; justify-content: center; }
          }
          .nav-link {
            position: relative;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--text-muted);
            transition: color 0.3s ease;
            padding: 4px 0;
          }
          .nav-link::after {
            content: '';
            position: absolute;
            bottom: -2px;
            left: 0;
            width: 0%;
            height: 1.5px;
            background: linear-gradient(90deg, var(--primary), var(--secondary));
            border-radius: 99px;
            transition: width 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          }
          .nav-link:hover {
            color: var(--text);
          }
          .nav-link:hover::after {
            width: 100%;
          }
          
          /* Mobile Drawer Styles */
          .mobile-drawer {
            position: fixed;
            inset: 0;
            background: rgba(2, 6, 23, 0.98);
            backdrop-filter: blur(20px);
            z-index: 2000;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 16px;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            opacity: 1;
            transform: translateY(0);
            pointer-events: auto;
            overflow-y: auto;
            padding: 80px 20px;
          }
          .mobile-drawer.hidden-drawer {
            opacity: 0;
            transform: translateY(-100%);
            pointer-events: none;
          }
        `}</style>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`mobile-drawer${isMenuOpen ? '' : ' hidden-drawer'}`}
        style={{ paddingTop: '100px' }}
      >
        <button
          onClick={() => setIsMenuOpen(false)}
          style={{ position: 'absolute', top: '28px', right: '28px', color: 'var(--text-muted)' }}
        >
          <X size={28} />
        </button>
        {navLinks.map((link, i) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsMenuOpen(false)}
            className="outfit"
            style={{
              fontSize: '1.5rem',
              fontWeight: 800,
              letterSpacing: '-0.01em',
              color: 'var(--text)',
              transition: 'color 0.3s, transform 0.3s',
              animationDelay: `${i * 0.05}s`,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = 'var(--primary)';
              e.currentTarget.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = 'var(--text)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            {link.name}
          </a>
        ))}
        <a href="#contact" className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => setIsMenuOpen(false)}>
          Hire Me
        </a>
      </div>
    </>
  );
};

export default Header;
