import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Annapurna Delight',
      description: 'A customized tiffin delivery and management system focused on fresh, home-style meals with flexible subscription plans.',
      tags: ['React', 'Next.js', 'Prisma', 'PostgreSQL'],
      image: '/tiffin.png',
      demo: 'https://tiffin-project-pi.vercel.app',
      accent: 'var(--primary)',
    },
    {
      title: 'DG News Portal',
      description: 'The latest and updated version of a professional news aggregation portal with real-time news categorizations.',
      tags: ['React', 'Framer Motion', 'REST API'],
      image: '/dgnews.png',
      demo: 'https://updated-dg-news.vercel.app',
      accent: '#0ea5e9',
    },
    {
      title: 'School Education Portal',
      description: 'A client-focused responsive school platform developed with Next.js, optimizing performance and user engagement.',
      tags: ['Next.js', 'React', 'Client Project'],
      image: '/ecom.png',
      demo: 'https://school-project-henna.vercel.app',
      accent: '#10b981',
    },
    {
      title: 'IPL Cricket Tracker',
      description: 'A real-time data tracking project for IPL cricket teams, scores, and player statistics with mobile-friendly interactions.',
      tags: ['React', 'D3.js', 'Stats API'],
      image: '/ipl.png',
      demo: 'https://ipl-cricket-project.vercel.app',
      accent: '#f43f5e',
    },
    {
      title: 'Makeup & Beauty Studio',
      description: 'A high-end, elegant service showcase for professional makeup artists and beauty consultation bookings.',
      tags: ['React', 'Tailwind CSS', 'Aesthetics'],
      image: '/makeup.png',
      demo: 'https://makeup-website-orcin.vercel.app',
      accent: '#ec4899',
    },
    {
      title: 'Adi Society Management',
      description: 'A localized housing society management system providing structured information and user coordination services.',
      tags: ['React', 'Dashboard', 'Admin Panel'],
      image: '/society.png',
      demo: 'https://adi-society-web.vercel.app',
      accent: '#6366f1',
    },
    {
      title: 'Homework & Task Tracker',
      description: 'A dedicated platform for management and tracking of academic homework and task assignments for students.',
      tags: ['React', 'Task Management', 'Management'],
      image: '/dashboard.png',
      demo: 'https://website-hw-orpin.vercel.app',
      accent: '#f59e0b',
    },
    {
      title: 'Portfolio Showcase v1',
      description: 'A previous iteration of my personal portfolio, used to test and refine early project presentation styles.',
      tags: ['React', 'Portfolio', 'Vercel'],
      image: '/crypto.png',
      demo: 'https://portfolio-file-xaez.vercel.app',
      accent: '#8b5cf6',
    }
  ];

  return (
    <section id="projects" className="section" style={{ position: 'relative', overflow: 'hidden', padding: '50px 24px' }}>
      
      {/* Background Subtle Ambiance */}
      <div style={{ position: 'absolute', top: '10%', right: '-5%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(99,102,241,0.06), transparent)', borderRadius: '50%', pointerEvents: 'none', filter: 'blur(100px)' }} />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ textAlign: 'center', marginBottom: '70px' }}
      >
        <span className="status-badge" style={{ background: 'rgba(99,102,241,0.1)', borderColor: 'rgba(99,102,241,0.15)', color: 'var(--primary)', fontSize: '10px' }}>
          LIVE DEPLOYMENTS
        </span>
        <h2 className="outfit" style={{ fontSize: 'clamp(2.2rem,5vw,3rem)', fontWeight: 900, letterSpacing: '-0.04em', marginTop: '12px', marginBottom: '12px' }}>
          Project <span className="grad-text">Gallery.</span>
        </h2>
        <div style={{ width: '50px', height: '3px', margin: '0 auto 20px', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', borderRadius: '99px' }} />
        <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto', fontSize: '0.95rem', lineHeight: 1.7 }}>
          A consolidated view of my functional applications and research-driven web development.
        </p>
      </motion.div>

      {/* Neat Compact Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))', 
        gap: '24px', 
        maxWidth: '1200px', 
        margin: '0 auto',
        perspective: '1200px',
        width: '100%'
      }}>
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            className="project-card glass-hover"
            initial={{ opacity: 0, y: 40, rotateX: 15, rotateY: -15, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
            whileHover={{ y: -10, rotateX: 5, rotateY: 5, scale: 1.02, zIndex: 10 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.08, type: 'spring', stiffness: 100, damping: 20 }}
            style={{ 
              background: 'rgba(15, 23, 42, 0.4)', 
              borderColor: 'rgba(255,255,255,0.05)',
              borderRadius: '20px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
              transformStyle: 'preserve-3d'
            }}
          >
            {/* Compact Image */}
            <div className="project-img-wrap" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', height: '200px' }}>
              <img 
                src={project.image} 
                alt={project.title} 
                style={{ 
                  filter: 'brightness(0.9)', 
                  transition: 'transform 0.8s ease',
                  height: '100%',
                  width: '100%',
                  objectFit: 'cover'
                }}
              />
              <div className="project-overlay" style={{ background: 'linear-gradient(to top, rgba(15,23,42,0.95), rgba(15,23,42,0.4))' }}>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link-btn"
                  style={{ 
                    background: 'var(--primary)', 
                    color: 'white', 
                    width: '50px',
                    height: '50px',
                    borderRadius: '12px',
                    border: 'none', 
                    boxShadow: '0 8px 24px rgba(99,102,241,0.3)'
                  }}
                >
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>

            {/* Compact Body */}
            <div className="project-body" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
                {project.tags.slice(0, 3).map(tag => (
                  <span key={tag} style={{ 
                    fontSize: '9px', 
                    fontWeight: 700, 
                    textTransform: 'uppercase', 
                    color: 'var(--primary)',
                    background: 'rgba(99,102,241,0.06)',
                    padding: '3px 10px',
                    borderRadius: '6px',
                    border: '1px solid rgba(99,102,241,0.1)'
                  }}>
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="outfit" style={{ 
                fontSize: '18px', 
                fontWeight: 900, 
                color: 'white', 
                marginBottom: '10px', 
                letterSpacing: '-0.02em'
              }}>
                {project.title}
              </h3>
              
              <p style={{ 
                color: 'var(--text-muted)', 
                fontSize: '13.5px', 
                lineHeight: 1.6, 
                marginBottom: '20px', 
                flex: 1 
              }}>
                {project.description}
              </p>

              <div style={{ marginTop: 'auto' }}>
                <a 
                  href={project.demo} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="grad-text outfit" 
                  style={{ 
                    fontSize: '12px', 
                    fontWeight: 900, 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.1em', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '8px' 
                  }}
                >
                  Live Demo <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Decorative Floor Glow */}
      <div style={{ position: 'absolute', bottom: '-150px', left: '50%', transform: 'translateX(-50%)', width: '80%', height: '300px', background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.04), transparent 70%)', pointerEvents: 'none' }} />
    </section>
  );
};

export default Projects;
