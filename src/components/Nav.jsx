
import { useEffect, useRef, useState } from 'react'
import { gsap, goTo } from '../lib/motion'
import { profile } from '../data'

const links = [
  ['About', '#about'],
  ['Work', '#work'],
  ['Journey', '#journey'],
  ['Toolbox', '#skills'],
  ['Milestones', '#milestones'],
]

export default function Nav({ ready }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!ready || !ref.current) return

    gsap.fromTo(
      ref.current,
      {
        y: -80,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1.1,
        delay: 0.3,
        ease: 'power3.out',
      }
    )
  }, [ready])

  const handleNavigation = (event, hash) => {
    event.preventDefault()
    setOpen(false)
    goTo(hash)
  }

  const handleMenuToggle = () => {
    setOpen((previous) => !previous)
  }

  return (
    <header
      className={`nav ${open ? 'is-open' : ''}`}
      ref={ref}
    >
      <a
        href="#top"
        className="nav-brand"
        onClick={(event) => handleNavigation(event, '#top')}
        aria-label={`${profile.name} home`}
      >
        <img src={profile.avatar} alt="" />

        <span>
          {profile.name.toLowerCase()}
          <em>.</em>
        </span>
      </a>

      <nav className="nav-links" aria-label="Primary navigation">
        {links.map(([label, hash]) => (
          <a
            key={hash}
            href={hash}
            onClick={(event) => handleNavigation(event, hash)}
          >
            {label}
          </a>
        ))}
      </nav>

      <a
        href="#contact"
        className="btn btn-coral nav-cta"
        onClick={(event) => handleNavigation(event, '#contact')}
      >
        Let’s chat <span aria-hidden="true">✦</span>
      </a>

      <button
        className="nav-burger"
        type="button"
        onClick={handleMenuToggle}
        aria-expanded={open}
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-controls="mobile-navigation"
      >
        <i />
        <i />
      </button>

      <nav
        className="nav-sheet"
        id="mobile-navigation"
        aria-label="Mobile navigation"
      >
        {links.concat([['Contact', '#contact']]).map(([label, hash]) => (
          <a
            key={hash}
            href={hash}
            onClick={(event) => handleNavigation(event, hash)}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}
