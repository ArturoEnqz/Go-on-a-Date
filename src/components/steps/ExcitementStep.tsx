import { useEffect } from 'react'
import { Bow } from '../Bow'

interface ExcitementStepProps {
  onContinue: () => void
}

const CONFETTI_COLORS = ['#F0B8D0', '#E8A0BE', '#C9A86C', '#FCE4EF', '#D4849F']

function Confetti() {
  const pieces = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 2}s`,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    size: 6 + Math.random() * 8,
  }))

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti__piece"
          style={{
            left: p.left,
            animationDelay: p.delay,
            background: p.color,
            width: p.size,
            height: p.size,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  )
}

export function ExcitementStep({ onContinue }: ExcitementStepProps) {
  useEffect(() => {
    const timer = setTimeout(onContinue, 2800)
    return () => clearTimeout(timer)
  }, [onContinue])

  return (
    <div className="step excitement">
      <Confetti />
      <div className="card-bow">
        <Bow size={56} />
      </div>
      <div className="excitement__emoji">💕</div>
      <h1 className="title">
        ¡Sabía que dirías <em>que sí</em>!
      </h1>
      <p className="subtitle">
        Mi corazón acaba de hacer un pequeño baile de alegría…
      </p>
      <div className="excitement__sparkles">
        <span className="sparkle" />
        <span className="sparkle" />
        <span className="sparkle" />
      </div>
    </div>
  )
}
