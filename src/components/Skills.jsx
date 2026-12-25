
import { useCallback, useEffect, useRef } from 'react'
import { gsap, useGSAP, Draggable } from '../lib/motion'
import { skills } from '../data'
import { Squiggle } from './Bits'
import Wave from './Wave'

const tones = ['coral', 'white', 'peach', 'ink', 'white', 'peach']

/** An interactive sticker sheet of skills with responsive positioning. */
export default function Skills() {
  const root = useRef(null)
  const board = useRef(null)

  const layout = useCallback((animate = false) => {
    if (!board.current) return

    const els = gsap.utils.toArray('.skill', board.current)
    const isMobile = window.innerWidth < 700

    board.current.classList.toggle('flow', isMobile)

    if (isMobile) {
      board.current.style.height = ''

      if (animate) {
        const parent = board.current
        const shuffled = [...els].sort(() => Math.random() - 0.5)

        shuffled.forEach((el) => parent.appendChild(el))
      }

      els.forEach((el, index) => {
        gsap.to(el, {
          x: 0,
          y: 0,
          xPercent: 0,
          yPercent: 0,
          rotate: animate
            ? gsap.utils.random(-8, 8)
            : ((index * 29) % 13) - 6,
          duration: animate ? 0.8 : 0,
          ease: 'elastic.out(1, 0.6)',
        })
      })

      return
    }

    const cols = window.innerWidth < 1100 ? 4 : 5
    const rows = Math.ceil(els.length / cols)
    const rowH = 92

    board.current.style.height = `${rows * rowH + 60}px`

    const order = els.map((_, index) => index)

    if (animate) {
      order.sort(() => Math.random() - 0.5)
    }

    els.forEach((el, index) => {
      const idx = order[index]
      const col = idx % cols
      const row = Math.floor(idx / cols)

      const jx = animate
        ? gsap.utils.random(-1.5, 1.5)
        : (((index * 37) % 7) - 3) * 0.5

      const jy = animate
        ? gsap.utils.random(-12, 12)
        : ((index * 53) % 21) - 10

      gsap.to(el, {
        left: `${8 + ((col + 0.5) / cols) * 84 + jx}%`,
        top: `${30 + (row + 0.5) * rowH + jy * 0.6}px`,
        x: 0,
        y: 0,
        xPercent: -50,
        yPercent: -50,
        rotate: animate
          ? gsap.utils.random(-14, 14)
          : ((index * 29) % 19) - 9,
        duration: animate ? 1.1 : 0,
        ease: 'elastic.out(1, 0.6)',
        delay: animate ? index * 0.015 : 0,
      })
    })
  }, [])

  useEffect(() => {
    layout(false)

    const handleResize = () => layout(false)

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [layout])

  useGSAP(() => {
    gsap.to('.sk-title .squiggle path', {
      strokeDashoffset: 0,
      duration: 1.2,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '.sk-title',
        start: 'top 80%',
      },
    })

    gsap.from('.skill', {
      scale: 0,
      stagger: {
        each: 0.03,
        from: 'random',
      },
      duration: 0.7,
      ease: 'back.out(2.6)',
      scrollTrigger: {
        trigger: board.current,
        start: 'top 80%',
      },
    })

    Draggable.create('.skill', {
      bounds: board.current,

      onPress() {
        gsap.to(this.target, {
          scale: 1.15,
          rotate: 0,
          zIndex: 5,
          duration: 0.2,
        })
      },

      onRelease() {
        gsap.to(this.target, {
          scale: 1,
          rotate: gsap.utils.random(-12, 12),
          zIndex: 1,
          duration: 0.6,
          ease: 'elastic.out(1, 0.5)',
        })
      },
    })
  }, { scope: root })

  return (
    <section className="skills section tint" id="skills" ref={root}>
      <Wave flip />

      <div className="wrap">
        <div className="sec-head sk-head">
          <div>
            <span className="pill">My toolbox</span>

            <h2 className="h2 sk-title">
              Things I’m <span className="hl">good at<Squiggle /></span>
            </h2>
          </div>

          <div className="sk-side">
            <p className="hand sec-note">
              psst, these stickers are draggable
            </p>

            <button
              className="btn btn-line"
              onClick={() => layout(true)}
              type="button"
              aria-label="Shuffle skill stickers"
            >
              Shuffle ✦
            </button>
          </div>
        </div>

        <div className="sk-board" ref={board}>
          {skills.map((skill, index) => (
            <span
              key={skill}
              className={`skill tone-${tones[index % tones.length]}`}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
