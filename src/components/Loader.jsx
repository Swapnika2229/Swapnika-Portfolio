
import { useEffect, useRef } from 'react'
import { gsap } from '../lib/motion'
import { profile } from '../data'

export default function Loader({ done, onFinish }) {
  const root = useRef(null)
  const finish = useRef(onFinish)
  const finished = useRef(false)

  useEffect(() => {
    finish.current = onFinish
  }, [onFinish])

  useEffect(() => {
    const element = root.current
    if (!element) return

    const face = element.querySelector('.ld-face')
    const bubble = element.querySelector('.ld-bubble')
    const bar = element.querySelector('.ld-bar i')

    if (!face || !bubble || !bar) return

    const intro = gsap.timeline()

    intro
      .fromTo(
        face,
        { scale: 0, rotate: -20 },
        {
          scale: 1,
          rotate: 0,
          duration: 1.2,
          ease: 'elastic.out(1, 0.55)',
        }
      )
      .fromTo(
        bubble,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          delay: 0.2,
          duration: 0.8,
          ease: 'back.out(2.5)',
        },
        0.5
      )
      .fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 0.85,
          duration: 2,
          ease: 'power2.out',
        },
        0
      )

    return () => {
      intro.kill()
    }
  }, [])

  useEffect(() => {
    if (!done || finished.current) return

    const element = root.current
    if (!element) return

    const bar = element.querySelector('.ld-bar i')
    const items = element.querySelectorAll('.ld-face, .ld-bubble, .ld-bar')

    if (!bar || !items.length) return

    finished.current = true

    const exit = gsap.timeline()

    exit
      .to(bar, {
        scaleX: 1,
        duration: 0.3,
      })
      .to(
        items,
        {
          scale: 0.6,
          opacity: 0,
          duration: 0.4,
          stagger: 0.05,
          ease: 'back.in(2)',
        }
      )
      .add(() => {
        finish.current?.()
      })
      .to(
        element,
        {
          yPercent: -100,
          duration: 0.9,
          ease: 'expo.inOut',
        },
        '-=0.1'
      )
      .set(element, {
        display: 'none',
      })

    return () => {
      exit.kill()
    }
  }, [done])

  return (
    <div
      className="loader"
      ref={root}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="ld-stack">
        <span className="ld-bubble hand">
          hi, it’s {profile.name}!
        </span>

        <img
          className="ld-face"
          src={profile.avatar}
          alt=""
        />

        <div className="ld-bar">
          <i />
        </div>
      </div>
    </div>
  )
}
