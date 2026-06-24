import { useCallback, useState } from 'react'
import { Bow } from './components/Bow'
import { InviteStep } from './components/steps/InviteStep'
import { ExcitementStep } from './components/steps/ExcitementStep'
import { DateTimeStep } from './components/steps/DateTimeStep'
import { FoodStep } from './components/steps/FoodStep'
import { ConfirmationStep } from './components/steps/ConfirmationStep'
import type { DatePlan, DateSelection, FoodOption } from './types'
import './styles/global.css'

type Step = 'invite' | 'excitement' | 'datetime' | 'food' | 'confirmation'

const STEP_ORDER: Step[] = ['invite', 'excitement', 'datetime', 'food', 'confirmation']

function getDefaultDate(): DateSelection {
  const now = new Date()
  return {
    month: now.getMonth(),
    day: now.getDate(),
    hour: 19,
    minute: 0,
    period: 'PM',
  }
}

function Progress({ current }: { current: Step }) {
  const idx = STEP_ORDER.indexOf(current)
  if (idx <= 1) return null

  return (
    <div className="progress" aria-hidden="true">
      {STEP_ORDER.slice(2).map((step, i) => (
        <span
          key={step}
          className={[
            'progress__dot',
            i + 2 === idx ? 'progress__dot--active' : '',
            i + 2 < idx ? 'progress__dot--done' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        />
      ))}
    </div>
  )
}

export default function App() {
  const [step, setStep] = useState<Step>('invite')
  const [date, setDate] = useState<DateSelection>(getDefaultDate)
  const [food, setFood] = useState<FoodOption | null>(null)

  const plan: DatePlan = { date, food: food! }

  const goTo = useCallback((next: Step) => setStep(next), [])

  const isWide = step === 'food'

  return (
    <div className="app">
      <div className="bow-corner bow-corner--tl">
        <Bow size={56} />
      </div>
      <div className="bow-corner bow-corner--tr">
        <Bow size={56} />
      </div>
      <div className="bow-corner bow-corner--bl">
        <Bow size={48} />
      </div>
      <div className="bow-corner bow-corner--br">
        <Bow size={48} />
      </div>

      <main className={`card ${isWide ? 'card--wide' : ''}`}>
        <Progress current={step} />

        {step === 'invite' && <InviteStep onYes={() => goTo('excitement')} />}
        {step === 'excitement' && (
          <ExcitementStep onContinue={() => goTo('datetime')} />
        )}
        {step === 'datetime' && (
          <DateTimeStep
            value={date}
            onChange={setDate}
            onContinue={() => goTo('food')}
          />
        )}
        {step === 'food' && (
          <FoodStep
            value={food}
            onChange={setFood}
            onContinue={() => goTo('confirmation')}
          />
        )}
        {step === 'confirmation' && <ConfirmationStep plan={plan} />}
      </main>
    </div>
  )
}
