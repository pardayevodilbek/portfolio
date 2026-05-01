import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'

const WORDS = ['React Developer', 'UI/UX Enthusiast', 'Frontend Engineer', 'Tailwind Expert']

export default function Hero() {
  const wordRef = useRef(null)
  const indexRef = useRef(0)

  useEffect(() => {
    let charIndex = 0
    let deleting = false
    let timeout

    const type = () => {
      const word = WORDS[indexRef.current]
      if (!deleting) {
        charIndex++
        if (wordRef.current) wordRef.current.textContent = word.slice(0, charIndex)
        if (charIndex === word.length) {
          deleting = true
          timeout = setTimeout(type, 1800)
          return
        }
      } else {
        charIndex--
        if (wordRef.current) wordRef.current.textContent = word.slice(0, charIndex)
        if (charIndex === 0) {
          deleting = false
          indexRef.current = (indexRef.current + 1) % WORDS.length
        }
      }
      timeout = setTimeout(type, deleting ? 60 : 90)
    }

    timeout = setTimeout(type, 800)
    return () => clearTimeout(timeout)
  }, [])

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '0 2rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(100,255,180,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(100,255,180,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 100%)',
      }} />

      {/* Glowing orbs */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.2, 0.12] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          width: 600, height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(100,255,180,0.15) 0%, transparent 70%)',
          top: '10%', right: '-10%',
          pointerEvents: 'none',
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.08, 0.14, 0.08] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        style={{
          position: 'absolute',
          width: 400, height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,180,255,0.12) 0%, transparent 70%)',
          bottom: '5%', left: '-5%',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 900, margin: '0 auto', width: '100%', paddingTop: '6rem' }}>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            color: 'var(--accent)',
            fontSize: '0.85rem',
            letterSpacing: '0.1em',
            marginBottom: '1.2rem',
          }}
        >
          — Salom, men
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(3rem, 8vw, 6.5rem)',
            lineHeight: 1.02,
            letterSpacing: '-0.02em',
            color: 'var(--text)',
          }}
        >
          Pardayev
        </motion.h1>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(3rem, 8vw, 6.5rem)',
            lineHeight: 1.02,
            letterSpacing: '-0.02em',
            background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '1.5rem',
          }}
        >
          Odilbek
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 600,
            fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
            color: 'var(--muted)',
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span ref={wordRef} style={{ color: 'var(--text)' }}></span>
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.9, repeat: Infinity }}
            style={{ color: 'var(--accent)', fontWeight: 300 }}
          >|</motion.span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          style={{
            maxWidth: 520,
            color: 'var(--muted)',
            lineHeight: 1.8,
            fontSize: '1rem',
            marginBottom: '3rem',
          }}
        >
          Zamonaviy va tezkor interfeys — foydalanuvchi tajribasini birinchi o'ringa qo'yib,
          esda qoladigan veb ilovalari yarataman.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.95 }}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(100,255,180,0.25)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '0.85rem 2rem',
              background: 'var(--accent)',
              color: 'var(--bg)',
              borderRadius: '6px',
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
              fontSize: '0.95rem',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            Loyihalarni ko'rish →
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04, background: 'rgba(100,255,180,0.05)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '0.85rem 2rem',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
              fontSize: '0.95rem',
              textDecoration: 'none',
              color: 'var(--text)',
              transition: 'background 0.2s',
            }}
          >
            CV yuklash
          </motion.a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          style={{ display: 'flex', gap: '1.5rem', marginTop: '3.5rem' }}
        >
          {[
            { label: 'GitHub', href: 'https://github.com' },
            { label: 'LinkedIn', href: 'https://linkedin.com' },
            { label: 'Telegram', href: 'https://t.me' },
          ].map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + i * 0.1 }}
              whileHover={{ color: 'var(--accent)', y: -2 }}
              style={{
                color: 'var(--muted)',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.75rem',
                textDecoration: 'none',
                letterSpacing: '0.05em',
                transition: 'color 0.2s',
              }}
            >
              {s.label}
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
        }}
      >
        <div style={{ width: 1, height: 50, background: 'linear-gradient(to bottom, transparent, var(--accent))' }} />
      </motion.div>
    </section>
  )
}
