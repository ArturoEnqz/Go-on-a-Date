import { useRef } from 'react'
import { Bow } from '../Bow'
import { RunawayNoButton } from '../RunawayNoButton'

interface InviteStepProps {
  onYes: () => void
}

export function InviteStep({ onYes }: InviteStepProps) {
  const actionsRef = useRef<HTMLDivElement>(null)

  return (
    <div className="step">
      <div className="card-bow">
        <Bow size={56} />
      </div>
      <h1 className="title">
        ¿Quieres salir <em>conmigo</em>?
      </h1>
      <p className="subtitle">
        Tengo algo muy especial planeado para nosotros…
      </p>
      <div ref={actionsRef} className="btn-row invite-actions">
        <button type="button" className="btn btn--primary" onClick={onYes}>
          ¡Sí, claro! ✨
        </button>
        <RunawayNoButton containerRef={actionsRef} />
      </div>
    </div>
  )
}
