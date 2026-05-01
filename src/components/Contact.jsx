import { motion, useInView } from 'motion/react'
import { useRef, useState } from 'react'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [focused, setFocused] = useState(null)
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  const inputStyle = (name) => ({
    width: '100%',
    padding: '0.9rem 1.1rem',
    background: focused === name ? 'rgba(100,255,180,0.03)' : 'var(--surface)',
    border: `1px solid ${focused === name ? 'rgba(100,255,180,0.35)' : 'var(--border)'}`,
    borderRadius: '6px',
    color: 'var(--text)',
    fontSize: '0.9rem',
    fontFamily: "'DM Sans', sans-serif",
    outline: 'none',
    transition: 'border-color 0.2s, background 0.2s',
    resize: 'none',
  })

  return (
    <section id="contact" ref={ref} style={{ padding: '8rem 2rem 10rem' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            color: 'var(--accent)',
            fontSize: '0.8rem',
            letterSpacing: '0.12em',
            marginBottom: '0.8rem',
          }}
        >
          04. Bog'lanish
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2rem, 5vw, 3.2rem)',
            marginBottom: '1rem',
          }}
        >
          Birgalikda ishlaylik
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '3rem', fontSize: '0.95rem' }}
        >
          Yangi loyiha, hamkorlik yoki shunchaki salom demoqchimisiz — men har doim ochiqman!
        </motion.p>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', textAlign: 'left' }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.8rem', color: 'var(--muted)', fontFamily: "'JetBrains Mono', monospace" }}>
                Ismingiz
              </label>
              <input
                type="text"
                placeholder="John Doe"
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused(null)}
                style={inputStyle('name')}
                required
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.8rem', color: 'var(--muted)', fontFamily: "'JetBrains Mono', monospace" }}>
                Email
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
                style={inputStyle('email')}
                required
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.8rem', color: 'var(--muted)', fontFamily: "'JetBrains Mono', monospace" }}>
              Mavzu
            </label>
            <input
              type="text"
              placeholder="Loyiha haqida..."
              onFocus={() => setFocused('subject')}
              onBlur={() => setFocused(null)}
              style={inputStyle('subject')}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.8rem', color: 'var(--muted)', fontFamily: "'JetBrains Mono', monospace" }}>
              Xabar
            </label>
            <textarea
              rows={5}
              placeholder="Xabaringizni yozing..."
              onFocus={() => setFocused('message')}
              onBlur={() => setFocused(null)}
              style={inputStyle('message')}
              required
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(100,255,180,0.2)' }}
            whileTap={{ scale: 0.98 }}
            style={{
              padding: '1rem 2rem',
              background: sent ? 'rgba(100,255,180,0.1)' : 'var(--accent)',
              color: sent ? 'var(--accent)' : 'var(--bg)',
              border: sent ? '1px solid var(--accent)' : 'none',
              borderRadius: '6px',
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: '0.95rem',
              cursor: 'pointer',
              transition: 'background 0.3s, color 0.3s',
            }}
          >
            {sent ? '✓ Xabar yuborildi!' : 'Xabar yuborish →'}
          </motion.button>
        </motion.form>

        {/* Direct contact */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center', gap: '2.5rem' }}
        >
          {[
            { label: 'pardayev.odilbek@gmail.com', href: 'mailto:pardayev.odilbek@gmail.com' },
            { label: '@pardayev_dev', href: 'https://t.me/pardayev_dev' },
          ].map(item => (
            <motion.a
              key={item.label}
              href={item.href}
              whileHover={{ color: 'var(--accent)' }}
              style={{
                color: 'var(--muted)',
                textDecoration: 'none',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.8rem',
                transition: 'color 0.2s',
              }}
            >
              {item.label}
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
