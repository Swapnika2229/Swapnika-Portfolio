
import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, ScrollTrigger } from '../lib/motion'
import { journey, profile } from '../data'
import { Squiggle } from './Bits'

/** A scrapbook map with a winding road and a traveling avatar. */
export default function Journey() {
  const root = useRef(null)
  const list = useRef(null)
  const trail = useRef(null)
  const walker = useRef(null)

  const [d, setD] = useState('')
  const [box, setBox] = useState({ w: 0, h: 0 })

  // Build the winding curve through every timeline dot.
  useEffect(() => {
    const element = list.current
    if (!element) return

    let frame

    const build = () => {
      cancelAnimationFrame(frame)

      frame = requestAnimationFrame(() => {
        const L = list.current
        if (!L) return

        const rect = L.getBoundingClientRect()
        const dots = [...L.querySelectorAll('.jr-dot')]

        if (!dots.length || rect.width === 0 || rect.height === 0) return

        const points = dots.map((el) => {
          const b = el.getBoundingClientRect()

          return [
            b.left - rect.left + b.width / 2,
            b.top - rect.top + b.height / 2,
          ]
        })

        const mobile = window.innerWidth < 760
        const amp = mobile ? 22 : Math.min(260, rect.width * 0.2)

        const start = [points[0][0], 0]
        let path = `M ${start[0]} ${start[1]} `
        let prev = start

        const allPoints = [
          ...points,
          [points[points.length - 1][0], rect.height],
        ]

        allPoints.forEach((point, i) => {
          const dir = i % 2 ? 1 : -1
          const dy = (point[1] - prev[1]) / 2

          path += `C ${prev[0] + amp * dir} ${prev[1] + dy}, `
          path += `${point[0] + amp * dir} ${point[1] - dy}, `
          path += `${point[0]} ${point[1]} `

          prev = point
        })

        setBox({ w: rect.width, h: rect.height })
        setD(path)
      })
    }

    build()

    const observer = new ResizeObserver(build)
    observer.observe(element)

    window.addEventListener('load', build)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('load', build)
    }
  }, [])

  // Draw the road and move the avatar along the curve.
  useEffect(() => {
    const path = trail.current
    const avatar = walker.current
    const trigger = list.current

    if (!d || !path || !avatar || !trigger) return

    let length

    try {
      length = path.getTotalLength()
    } catch {
      return
    }

    if (!length) return

    path.style.strokeDasharray = `${length}`
    path.style.strokeDashoffset = `${length}`

    const updateWalker = (progress) => {
      const point = path.getPointAtLength(length * progress)

      avatar.style.transform = `translate(${point.x}px, ${point.y}px)`
    }

    updateWalker(0)

    const scrollTrigger = ScrollTrigger.create({
      trigger,
      start: 'top 65%',
      end: 'bottom 65%',
      scrub: 0.4,

      onUpdate: (self) => {
        path.style.strokeDashoffset = `${length * (1 - self.progress)}`
        updateWalker(self.progress)
      },
    })

    ScrollTrigger.refresh()

    return () => {
      scrollTrigger.kill()
    }
  }, [d])

  useGSAP(() => {
    gsap.to('.jr-title .squiggle path', {
      strokeDashoffset: 0,
      duration: 1.2,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '.jr-title',
        start: 'top 80%',
      },
    })

    gsap.utils.toArray('.jr-item', root.current).forEach((item, i) => {
      const polaroid = item.querySelector('.polaroid')
      const card = item.querySelector('.jr-card')
      const dot = item.querySelector('.jr-dot')

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: 'top 78%',
        },
      })

      timeline
        .from(polaroid, {
          y: 60,
          rotate: i % 2 ? 14 : -14,
          scale: 0.8,
          opacity: 0,
          duration: 1.1,
          ease: 'back.out(1.6)',
        })
        .from(
          card,
          {
            x: i % 2 ? -50 : 50,
            opacity: 0,
            duration: 1,
          },
          0.15
        )
        .from(
          dot,
          {
            scale: 0,
            duration: 0.6,
            ease: 'back.out(3)',
          },
          0.1
        )
    })
  }, { scope: root })

  return (
    <section className="journey section" id="journey" ref={root}>
      <div className="wrap">
        <div className="sec-head center">
          <span className="pill">My journey</span>

          <h2 className="h2 jr-title">
            The story <span className="hl">so far<Squiggle /></span>
          </h2>

          <p className="hand sec-note">follow the road ↓</p>
        </div>

        <ol className="jr-list" ref={list}>
          <svg
            className="jr-map"
            width={box.w}
            height={box.h}
            viewBox={`0 0 ${box.w || 1} ${box.h || 1}`}
            aria-hidden="true"
          >
            <path d={d} className="jr-road" />
            <path d={d} className="jr-trail" ref={trail} />
          </svg>

          <span className="jr-walker" ref={walker} aria-hidden="true">
            <img src={profile.avatar} alt="" />
          </span>

          {journey.map((item, i) => (
            <li
              className={`jr-item ${i % 2 ? 'flip' : ''}`}
              key={item.title}
            >
              <figure
                className="polaroid"
                style={{ '--r': `${i % 2 ? 4 : -4}deg` }}
              >
                <span className="tape" />

                <img src={item.photo} alt="" loading="lazy" />

                <figcaption className="hand">
                  {item.note}
                </figcaption>
              </figure>

              <span className="jr-dot" />

              <div className="jr-card">
                <span className="jr-year hand">{item.year}</span>

                <h3>{item.title}</h3>

                <span className="jr-org">{item.org}</span>

                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
