
import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { scoreboard, certifications } from '../data'
import { Squiggle } from './Bits'
import Wave from './Wave'
import Brand from './Brand'
import Odometer from './Odometer'

/** Certificate wall and animated achievement statistics. */
export default function Milestones() {
  const root = useRef(null)

  useGSAP(() => {
    const section = root.current

    if (!section) return

    // Animate decorative squiggles as they enter the viewport.
    gsap.utils.toArray('.squiggle path', section).forEach((path) => {
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.2,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: path,
          start: 'top 85%',
        },
      })
    })

    // Reveal the certificate frames with a subtle scrapbook effect.
    gsap.from('.cert-frame', {
      y: 50,
      rotate: (index) => (index % 2 ? 8 : -8),
      opacity: 0,
      stagger: 0.06,
      duration: 0.9,
      ease: 'back.out(1.6)',
      scrollTrigger: {
        trigger: '.ms-wall',
        start: 'top 85%',
      },
    })

    // Animate achievement numbers and their supporting details.
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: '.nums',
        start: 'top 82%',
      },
    })

    timeline.from('.num-cell', {
      y: 40,
      opacity: 0,
      stagger: 0.12,
      duration: 0.8,
      ease: 'power3.out',
    })

    gsap.utils.toArray('.nums .odo-col', section).forEach((col, index) => {
      const digit = Number(col.dataset.d)

      if (Number.isNaN(digit)) return

      timeline.fromTo(
        col,
        { yPercent: 0 },
        {
          yPercent: -((10 + digit) / 20) * 100,
          duration: 2.2,
          ease: 'power4.out',
        },
        0.15 + index * 0.05
      )
    })

    timeline
      .from('.num-line', {
        scaleX: 0,
        stagger: 0.12,
        duration: 1.2,
        ease: 'expo.inOut',
      }, 0.4)
      .from('.num-meta, .num-note', {
        y: 12,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
      }, 0.9)
  }, { scope: root })

  return (
    <section
      className="milestones section"
      id="milestones"
      ref={root}
    >
      <Wave flip />

      <div className="wrap">
        <div className="sec-head center">
          <span className="pill">Milestones</span>

          <h2 className="h2">
            Certificate <span className="hl">wall<Squiggle /></span>
          </h2>
        </div>

        <div className="ms-wall">
          {certifications.map(([title, issuer, brand], index) => (
            <figure
              className="cert-frame"
              key={title}
              style={{
                '--r': `${[-2, 1.5, -1, 2][index % 4]}deg`,
              }}
            >
              <span className="cert-border">
                <span className="cert-logo">
                  <Brand name={brand} size={30} />
                </span>

                <b>{title}</b>

                <span className="cert-by">{issuer}</span>

                <span className="cert-seal" aria-hidden="true">
                  ✓
                </span>
              </span>
            </figure>
          ))}
        </div>

        <div className="sec-head center ms-nums-head">
          <h2 className="h2">
            By the <span className="hl">numbers<Squiggle /></span>
          </h2>
        </div>

        <div className="nums">
          {scoreboard.map((stat) => (
            <div className="num-cell" key={stat.label}>
              <div className="num-val">
                <Odometer value={stat.value} />
                <small>{stat.suffix}</small>
              </div>

              <i className="num-line" />

              <div className="num-meta">
                <Brand name={stat.brand} size={18} />
                <b>{stat.label}</b>
              </div>

              <span className="num-note">{stat.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
