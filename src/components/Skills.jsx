import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

const skills = [
  { name: 'React', level: 85, icon: '⚛️' },
  { name: 'JavaScript', level: 80, icon: '🟨' },
  { name: 'HTML / CSS', level: 92, icon: '🎨' },
  { name: 'Tailwind CSS', level: 88, icon: '💨' },
  { name: 'Motion / Framer', level: 72, icon: '🎭' },
  { name: 'Shadcn / UI', level: 80, icon: '🧩' },
  { name: 'Git & GitHub', level: 75, icon: '🐙' },
  { name: 'Vite', level: 78, icon: '⚡' },
]

const tools = [
  'VS Code', 'Figma', 'Chrome DevTools', 'npm / yarn',
  'React Router', 'REST API', 'Axios', 'Zustand'
]

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" ref={ref} style={{
      padding: '8rem 2rem',
      background: 'linear-gradient(180deg, var(--bg) 0%, var(--surface) 50%, var(--bg) 100%)',
    }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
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
          02. Ko'nikmalar
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2rem, 5vw, 3.2rem)',
            marginBottom: '4rem',
          }}
        >
          Texnik arsenal
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem 4rem' }}>
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.07 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{ fontSize: '1rem' }}>{skill.icon}</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: '0.92rem', color: 'var(--text)' }}>
                    {skill.name}
                  </span>
                </div>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.75rem',
                  color: 'var(--accent)',
                }}>
                  {skill.level}%
                </span>
              </div>
              <div style={{
                height: 4,
                background: 'var(--border)',
                borderRadius: 2,
                overflow: 'hidden',
              }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
                    borderRadius: 2,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          style={{ marginTop: '4rem' }}
        >
          <h3 style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 600,
            fontSize: '1.1rem',
            marginBottom: '1.5rem',
            color: 'var(--muted)',
          }}>
            Asboblar va kutubxonalar
          </h3>
          <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
            {tools.map((tool, i) => (
              <motion.span
                key={tool}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.9 + i * 0.06 }}
                whileHover={{ scale: 1.05, borderColor: 'var(--accent)' }}
                style={{
                  padding: '0.45rem 1.1rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--border)',
                  borderRadius: '50px',
                  fontSize: '0.83rem',
                  color: 'var(--text)',
                  cursor: 'default',
                  transition: 'border-color 0.2s, transform 0.2s',
                }}
              >
                {tool}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
