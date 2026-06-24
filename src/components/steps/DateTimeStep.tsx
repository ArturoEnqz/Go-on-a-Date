import { useMemo } from 'react'
import { Bow } from '../Bow'
import { getDaysInMonth, MONTHS, type DateSelection } from '../../types'

interface DateTimeStepProps {
  value: DateSelection
  onChange: (value: DateSelection) => void
  onContinue: () => void
}

const WEEKDAYS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do']
const HOURS = Array.from({ length: 12 }, (_, i) => i + 1)
const MINUTES = ['00', '15', '30', '45']

export function DateTimeStep({ value, onChange, onContinue }: DateTimeStepProps) {
  const today = useMemo(() => new Date(), [])
  const year = today.getFullYear()

  const daysInMonth = getDaysInMonth(value.month, year)
  const firstDayOfWeek = new Date(year, value.month, 1).getDay()
  const startOffset = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1

  const calendarDays = useMemo(() => {
    const days: (number | null)[] = []
    for (let i = 0; i < startOffset; i++) days.push(null)
    for (let d = 1; d <= daysInMonth; d++) days.push(d)
    return days
  }, [startOffset, daysInMonth])

  const isPastDay = (day: number) => {
    const date = new Date(year, value.month, day)
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    return date < todayStart
  }

  const prevMonth = () => {
    const newMonth = value.month === 0 ? 11 : value.month - 1
    if (newMonth < today.getMonth() && year <= today.getFullYear()) return
    onChange({ ...value, month: newMonth, day: Math.min(value.day, getDaysInMonth(newMonth, year)) })
  }

  const nextMonth = () => {
    const newMonth = value.month === 11 ? 0 : value.month + 1
    onChange({ ...value, month: newMonth, day: Math.min(value.day, getDaysInMonth(newMonth, year)) })
  }

  const canGoPrev = value.month > today.getMonth() || year > today.getFullYear()

  const hour12 = value.hour === 0 ? 12 : value.hour > 12 ? value.hour - 12 : value.hour

  const handleHourChange = (h: number) => {
    const hour24 =
      value.period === 'AM'
        ? h === 12 ? 0 : h
        : h === 12 ? 12 : h + 12
    onChange({ ...value, hour: hour24 })
  }

  const handlePeriodChange = (period: 'AM' | 'PM') => {
    const current12 = value.hour === 0 ? 12 : value.hour > 12 ? value.hour - 12 : value.hour
    const hour24 =
      period === 'AM'
        ? current12 === 12 ? 0 : current12
        : current12 === 12 ? 12 : current12 + 12
    onChange({ ...value, period, hour: hour24 })
  }

  return (
    <div className="step">
      <div className="card-bow">
        <Bow size={48} />
      </div>
      <h1 className="title">
        ¿Cuándo estás <em>libre</em>?
      </h1>
      <p className="subtitle">Elige el día y la hora perfectos para nosotros</p>

      <div className="datetime">
        <div>
          <p className="datetime__section-label">Fecha</p>
          <div className="month-picker">
            <button
              type="button"
              className="month-picker__btn"
              onClick={prevMonth}
              disabled={!canGoPrev}
              aria-label="Mes anterior"
            >
              ‹
            </button>
            <span className="month-picker__label">{MONTHS[value.month]}</span>
            <button
              type="button"
              className="month-picker__btn"
              onClick={nextMonth}
              aria-label="Mes siguiente"
            >
              ›
            </button>
          </div>
          <div className="day-grid" role="grid" aria-label="Seleccionar día">
            {WEEKDAYS.map((wd) => (
              <span key={wd} className="day-grid__weekday">
                {wd}
              </span>
            ))}
            {calendarDays.map((day, i) =>
              day === null ? (
                <span key={`empty-${i}`} className="day-grid__day day-grid__day--empty" />
              ) : (
                <button
                  key={day}
                  type="button"
                  role="gridcell"
                  className={[
                    'day-grid__day',
                    value.day === day ? 'day-grid__day--selected' : '',
                    isPastDay(day) ? 'day-grid__day--past' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  disabled={isPastDay(day)}
                  onClick={() => onChange({ ...value, day })}
                  aria-selected={value.day === day}
                  aria-label={`${day} de ${MONTHS[value.month]}`}
                >
                  {day}
                </button>
              )
            )}
          </div>
        </div>

        <div>
          <p className="datetime__section-label">Hora</p>
          <div className="time-picker">
            <div className="time-picker__select-wrapper">
              <select
                className="time-picker__select"
                value={hour12}
                onChange={(e) => handleHourChange(Number(e.target.value))}
                aria-label="Hora"
              >
                {HOURS.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>
            <span className="time-picker__separator">:</span>
            <div className="time-picker__select-wrapper">
              <select
                className="time-picker__select"
                value={value.minute.toString().padStart(2, '0')}
                onChange={(e) => onChange({ ...value, minute: Number(e.target.value) })}
                aria-label="Minutos"
              >
                {MINUTES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
            <div className="period-toggle" role="group" aria-label="AM o PM">
              {(['AM', 'PM'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  className={`period-toggle__btn ${value.period === p ? 'period-toggle__btn--active' : ''}`}
                  onClick={() => handlePeriodChange(p)}
                  aria-pressed={value.period === p}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="btn-row">
        <button type="button" className="btn btn--primary" onClick={onContinue}>
          Continuar →
        </button>
      </div>
    </div>
  )
}
