interface BowProps {
  size?: number
  className?: string
}

export function Bow({ size = 64, className = '' }: BowProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse cx="32" cy="36" rx="6" ry="8" fill="#E8A0BE" />
      <ellipse cx="32" cy="36" rx="3" ry="5" fill="#FCE4EF" />
      <path
        d="M32 28C32 28 18 20 10 24C6 26 8 36 16 38C22 40 28 34 32 32"
        fill="#F0B8D0"
        stroke="#D4849F"
        strokeWidth="1"
      />
      <path
        d="M32 28C32 28 46 20 54 24C58 26 56 36 48 38C42 40 36 34 32 32"
        fill="#F0B8D0"
        stroke="#D4849F"
        strokeWidth="1"
      />
      <path
        d="M32 28C32 28 24 14 28 8C30 5 34 5 36 8C40 14 32 28 32 28Z"
        fill="#F0B8D0"
        stroke="#D4849F"
        strokeWidth="1"
      />
      <circle cx="14" cy="30" r="2" fill="#D4849F" opacity="0.4" />
      <circle cx="50" cy="30" r="2" fill="#D4849F" opacity="0.4" />
    </svg>
  )
}
