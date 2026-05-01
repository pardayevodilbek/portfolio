import { motion, useInView } from 'motion/react'
import { useRef, useState } from 'react'

const projects = [
  {
    id: 1,
    title: 'DevBook',
    desc: "Landing page loyihasi — Shadcn/UI va Tailwind CSS bilan qurilgan zamonaviy developer kitob platformasi.",
    tags: ['React', 'Shadcn/UI', 'Tailwind CSS', 'Motion'],
    color: '#64ffb4',
    emoji: '📚',
    link: '#',
    github: '#',
  },
  {
    id: 2,
    title: 'Admin Dashboard',
    desc: "Platzi Fake Store API dan ma'lumot olib, mahsulotlarni CRUD operatsiyalari bilan boshqaruvchi admin panel.",
    tags: ['React', 'REST API', 'React Router', 'CSS Grid'],
    color: '#00b4ff',
    emoji: '📊',
    link: '#',
    github: '#',
  },
  {
    id: 3,
    title: 'Product Cards',
    desc: "Public API bilan ishlovchi mahsulot kartochkalar — hover animatsiyalar, loading states va error handling.",
    tags: ['React', 'useEffect', 'Tailwind', 'CSS Animations'],
    color: '#ff6b9d',
    emoji: '🛍️',
    link: '#',
    github: '#',
  },
  {
    id: 4,
    title: 'Sidebar Nav',
    desc: "React Router bilan qurilgan responsive sidebar navigatsiya tizimi — collapsible va animated.",
    tags: ['React Router', 'Tailwind', 'Motion', 'Responsive'],
    color: '#ffd166',
    emoji: '🗂️',
    link: '#',
    github: '#',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [hovered, setHovered] = useState(null)

  return (
    <section id="projects" ref={ref} style={{ padding: '8rem 2rem' }}>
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
          03. Loyihalar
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
          Nimalar qurishim
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.6 }}
              onHoverStart={() => setHovered(project.id)}
              onHoverEnd={() => setHovered(null)}
              style={{
                padding: '2rem',
                background: 'var(--surface)',
                border: `1px solid ${hovered === project.id ? project.color + '40' : 'var(--border)'}`,
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'border-color 0.3s',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Top glow */}
              <motion.div
                animate={{ opacity: hovered === project.id ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0,
                  height: 1,
                  background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
                }}
              />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.2rem' }}>
                <span style={{ fontSize: '2rem' }}>{project.emoji}</span>
                <div style={{ display: 'flex', gap: '0.8rem' }}>
                  <motion.a
                    href={project.github}
                    whileHover={{ color: project.color }}
                    style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: '0.8rem', fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    GitHub
                  </motion.a>
                  <motion.a
                    href={project.link}
                    whileHover={{ color: project.color }}
                    style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: '0.8rem', fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Demo ↗
                  </motion.a>
                </div>
              </div>

              <h3 style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: '1.3rem',
                marginBottom: '0.7rem',
                color: 'var(--text)',
              }}>
                {project.title}
              </h3>

              <p style={{
                color: 'var(--muted)',
                fontSize: '0.88rem',
                lineHeight: 1.7,
                marginBottom: '1.5rem',
              }}>
                {project.desc}
              </p>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    style={{
                      padding: '0.25rem 0.7rem',
                      background: `${project.color}10`,
                      border: `1px solid ${project.color}25`,
                      borderRadius: '3px',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.7rem',
                      color: project.color,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
