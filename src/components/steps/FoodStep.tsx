import { Bow } from '../Bow'
import { FOOD_OPTIONS, type FoodOption } from '../../types'

interface FoodStepProps {
  value: FoodOption | null
  onChange: (food: FoodOption) => void
  onContinue: () => void
}

export function FoodStep({ value, onChange, onContinue }: FoodStepProps) {
  return (
    <div className="step">
      <div className="card-bow">
        <Bow size={48} />
      </div>
      <h1 className="title">
        ¿Qué se te <em>antoja</em>?
      </h1>
      <p className="subtitle">Elige la cocina para nuestra cita especial</p>

      <div className="food-grid" role="radiogroup" aria-label="Tipo de comida">
        {FOOD_OPTIONS.map((food) => (
          <button
            key={food.id}
            type="button"
            role="radio"
            aria-checked={value === food.id}
            className={`food-card ${value === food.id ? 'food-card--selected' : ''}`}
            onClick={() => onChange(food.id)}
          >
            <img
              src={food.image}
              alt={food.label}
              className="food-card__image"
              width={96}
              height={96}
              loading="lazy"
              decoding="async"
            />
            <span className="food-card__label">{food.label}</span>
          </button>
        ))}
      </div>

      <div className="btn-row">
        <button
          type="button"
          className="btn btn--primary"
          onClick={onContinue}
          disabled={!value}
        >
          Continuar →
        </button>
      </div>
    </div>
  )
}
