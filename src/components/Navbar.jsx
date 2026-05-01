import { motion } from 'motion/react'
import { useState, useEffect } from 'react'

const links = ['About', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '1.2rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(8,12,20,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(100,255,180,0.08)' : '1px solid transparent',
        transition: 'all 0.4s ease',
      }}
    >
      {/* Logo */}
      <a href="#hero" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '1.1rem', color: 'var(--accent)', letterSpacing: '0.05em', textDecoration: 'none' }}>
        PO<span style={{ color: 'var(--text)', opacity: 0.4 }}>.</span>
      </a>

      {/* Desktop links */}
      <div style={{ display: 'flex', gap: '2.5rem' }} className="hidden-mobile">
        {links.map((link, i) => (
          <motion.a
            key={link}
            href={`#${link.toLowerCase()}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i + 0.3 }}
            whileHover={{ color: 'var(--accent)' }}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.78rem',
              color: 'var(--muted)',
              textDecoration: 'none',
              letterSpacing: '0.08em',
              transition: 'color 0.2s',
            }}
          >
            <span style={{ color: 'var(--accent)', opacity: 0.7 }}>0{i + 1}.</span> {link}
          </motion.a>
        ))}
      </div>

      {/* CTA */}
      <motion.a
        href="#contact"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.78rem',
          padding: '0.5rem 1.2rem',
          border: '1px solid var(--accent)',
          borderRadius: '4px',
          color: 'var(--accent)',
          textDecoration: 'none',
          transition: 'background 0.2s',
        }}
        className="hidden-mobile"
      >
        Bog'lanish
      </motion.a>
    </motion.nav>
  )
}
