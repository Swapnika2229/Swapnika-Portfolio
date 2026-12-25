
import { useEffect, useRef } from 'react'
import { gsap } from '../lib/motion'

const BASE = import.meta.env.BASE_URL

/**
 * Interactive portrait that follows the visitor's cursor.
 * Responsive sticker frames are drawn onto a canvas.
 */
export default function LookAt({
  from,
  to,
  className = '',
  label = 'Portrait',
}) {
  const canvasRef = useRef(null)
  const imagesRef = useRef([])
  const stateRef = useRef({
    current: 0,
    target: 0,
    drawn: -1,
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || from > to) return

    const context = canvas.getContext('2d')
    if (!context) return

    const isSmallScreen = window.innerWidth < 820
    const directory = isSmallScreen ? 'sm' : 'lg'
    const state = stateRef.current

    state.current = 0
    state.target = 0
    state.drawn = -1

    imagesRef.current = []

    for (let frame = from; frame <= to; frame++) {
      const image = new Image()

      image.src = `${BASE}img/stickers/${directory}/f${String(
        frame
      ).padStart(3, '0')}.webp`

      image.onload = () => {
        state.drawn = -1
      }

      imagesRef.current.push(image)
    }

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = canvas.clientWidth
      const height = canvas.clientHeight

      if (!width || !height) return

      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)

      state.drawn = -1
    }

    const resizeObserver = new ResizeObserver(resizeCanvas)
    resizeObserver.observe(canvas)
    resizeCanvas()

    const handlePointerMove = (event) => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width) return

      const centerX = rect.left + rect.width / 2

      state.target = Math.min(
        1,
        Math.max(0, (centerX - event.clientX) / (rect.width * 1.1))
      )
    }

    const handlePointerLeave = () => {
      state.target = 0
    }

    const drawFrame = () => {
      state.current += (state.target - state.current) * 0.08

      const frameCount = to - from
      const index = Math.round(state.current * frameCount)

      if (index === state.drawn) return

      let image = imagesRef.current[index]

      if (!image?.complete || !image.naturalWidth) {
        image = imagesRef.current.find(
          (item) => item?.complete && item.naturalWidth
        )
      }

      if (!image) return

      state.drawn = index

      const scale = Math.min(
        canvas.width / image.naturalWidth,
        canvas.height / image.naturalHeight
      )

      const width = image.naturalWidth * scale
      const height = image.naturalHeight * scale

      context.clearRect(0, 0, canvas.width, canvas.height)

      context.drawImage(
        image,
        (canvas.width - width) / 2,
        canvas.height - height,
        width,
        height
      )
    }

    window.addEventListener('pointermove', handlePointerMove)
    document.addEventListener('pointerleave', handlePointerLeave)

    gsap.ticker.add(drawFrame)

    return () => {
      gsap.ticker.remove(drawFrame)
      resizeObserver.disconnect()

      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)

      imagesRef.current = []
    }
  }, [from, to])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-label={label}
      role="img"
    />
  )
}
