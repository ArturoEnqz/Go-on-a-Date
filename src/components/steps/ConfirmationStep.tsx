import { useState } from 'react'
import { Bow } from '../Bow'
import { sendConfirmation } from '../../lib/sendConfirmation'
import {
  FOOD_OPTIONS,
  formatDateSelection,
  type DatePlan,
} from '../../types'

interface ConfirmationStepProps {
  plan: DatePlan
}

type ConfirmStatus = 'idle' | 'sending' | 'sent' | 'error'

export function ConfirmationStep({ plan }: ConfirmationStepProps) {
  const food = FOOD_OPTIONS.find((f) => f.id === plan.food)
  const [status, setStatus] = useState<ConfirmStatus>('idle')

  const handleConfirm = async () => {
    setStatus('sending')
    try {
      await sendConfirmation(plan)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="step confirmation">
      <div className="card-bow">
        <Bow size={56} />
      </div>
      <h1 className="title">
        ¡Todo listo, <em>miaumorcita</em>!
      </h1>
      <p className="subtitle">Así quedó nuestra cita perfecta</p>

      <div className="confirmation__summary">
        <div className="confirmation__row">
          <span className="confirmation__icon">📅</span>
          <span>{formatDateSelection(plan.date)}</span>
        </div>
        <div className="confirmation__row">
          {food && (
            <img
              src={food.image}
              alt=""
              className="confirmation__food-img"
              width={56}
              height={56}
            />
          )}
          <span>{food?.label}</span>
        </div>
      </div>

      <p className="confirmation__dev-note">
        Esto es lo bueno de tener un novio{' '}
        <strong>desarrollador de software</strong>: que nada es común, todo está
        hecho con detalle y pensado solo para ti.
      </p>

      {status === 'sent' && (
        <p className="confirmation__feedback confirmation__feedback--success">
          ¡Listo, miaumorcita! Ya tengo los detalles de nuestra cita. ¡Nos vemos pronto! 💕
        </p>
      )}

      {status === 'error' && (
        <p className="confirmation__feedback confirmation__feedback--error">
          Algo salió mal. Inténtalo de nuevo en un momento.
        </p>
      )}

      <div className="btn-row">
        {status === 'idle' || status === 'error' ? (
          <button
            type="button"
            className="btn btn--gold"
            onClick={handleConfirm}
          >
            Confirmar ✨
          </button>
        ) : status === 'sending' ? (
          <button type="button" className="btn btn--gold" disabled>
            Un momentito…
          </button>
        ) : null}
      </div>
    </div>
  )
}
