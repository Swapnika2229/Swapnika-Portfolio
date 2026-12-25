
import { brands } from '../lib/brands'

/**
 * Official brand mark using Simple Icons.
 * Supports original brand colours or monochrome styling.
 */
export default function Brand({
  name,
  size = 22,
  mono = false,
}) {
  const brand = brands[name]

  if (!brand) return null

  return (
    <svg
      className="brand"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role="img"
      aria-label={`${brand.title} logo`}
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
    >
      <path
        d={brand.path}
        fill={mono ? 'currentColor' : brand.hex}
      />
    </svg>
  )
}
