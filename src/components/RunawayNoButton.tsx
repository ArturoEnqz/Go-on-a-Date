import { useCallback, useEffect, useRef } from 'react'

const DETECTION_RADIUS = 200
const URGENT_RADIUS = 100
const ESCAPE_DISTANCE = 220
const EDGE_PADDING = 6
const ESCAPE_COOLDOWN_MS = 320
const LERP_SPEED = 0.11
const SNAP_THRESHOLD = 0.8
const ESCAPE_ANGLES = [0, 0.35, -0.35, 0.7, -0.7, 1.05, -1.05, Math.PI / 2, -Math.PI / 2]

interface RunawayNoButtonProps {
  containerRef: React.RefObject<HTMLDivElement | null>
  onClick?: () => void
}

export function RunawayNoButton({ containerRef, onClick }: RunawayNoButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const fleeingRef = useRef(false)
  const currentRef = useRef({ x: 0, y: 0 })
  const targetRef = useRef({ x: 0, y: 0 })
  const pointerRef = useRef({ x: -9999, y: -9999 })
  const checkRafRef = useRef<number | null>(null)
  const animRafRef = useRef<number | null>(null)
  const lastEscapeRef = useRef(0)

  const applyPosition = useCallback((x: number, y: number) => {
    const button = buttonRef.current
    if (!button) return
    button.style.left = `${x}px`
    button.style.top = `${y}px`
  }, [])

  const animate = useCallback(() => {
    const cx = currentRef.current.x
    const cy = currentRef.current.y
    const tx = targetRef.current.x
    const ty = targetRef.current.y

    const nx = cx + (tx - cx) * LERP_SPEED
    const ny = cy + (ty - cy) * LERP_SPEED

    currentRef.current = { x: nx, y: ny }
    applyPosition(nx, ny)

    if (Math.hypot(tx - nx, ty - ny) > SNAP_THRESHOLD) {
      animRafRef.current = requestAnimationFrame(animate)
    } else {
      currentRef.current = { x: tx, y: ty }
      applyPosition(tx, ty)
      animRafRef.current = null
    }
  }, [applyPosition])

  const moveTo = useCallback(
    (x: number, y: number) => {
      targetRef.current = { x, y }
      if (animRafRef.current === null) {
        animRafRef.current = requestAnimationFrame(animate)
      }
    },
    [animate]
  )

  const activateFleeing = useCallback(
    (button: HTMLButtonElement, container: HTMLDivElement) => {
      if (fleeingRef.current) return

      const containerRect = container.getBoundingClientRect()
      const buttonRect = button.getBoundingClientRect()

      fleeingRef.current = true
      container.classList.add('invite-actions--fleeing')

      const x = buttonRect.left - containerRect.left
      const y = buttonRect.top - containerRect.top
      currentRef.current = { x, y }
      targetRef.current = { x, y }

      button.classList.add('runaway-btn--fleeing')
      applyPosition(x, y)
    },
    [applyPosition]
  )

  const escapeFrom = useCallback(
    (clientX: number, clientY: number) => {
      const container = containerRef.current
      const button = buttonRef.current
      if (!container || !button) return

      const containerRect = container.getBoundingClientRect()
      const buttonRect = button.getBoundingClientRect()

      const pos = fleeingRef.current ? currentRef.current : {
        x: buttonRect.left - containerRect.left,
        y: buttonRect.top - containerRect.top,
      }

      const btnCenterX = containerRect.left + pos.x + buttonRect.width / 2
      const btnCenterY = containerRect.top + pos.y + buttonRect.height / 2
      const dist = Math.hypot(clientX - btnCenterX, clientY - btnCenterY)

      if (dist > DETECTION_RADIUS) return

      const now = performance.now()
      const urgent = dist < URGENT_RADIUS
      if (!urgent && now - lastEscapeRef.current < ESCAPE_COOLDOWN_MS) return

      if (!fleeingRef.current) {
        activateFleeing(button, container)
      }

      const relMouseX = clientX - containerRect.left
      const relMouseY = clientY - containerRect.top
      const relBtnX = currentRef.current.x + buttonRect.width / 2
      const relBtnY = currentRef.current.y + buttonRect.height / 2

      let dx = relBtnX - relMouseX
      let dy = relBtnY - relMouseY
      const len = Math.hypot(dx, dy) || 1
      dx /= len
      dy /= len

      const maxX = Math.max(EDGE_PADDING, containerRect.width - buttonRect.width - EDGE_PADDING)
      const maxY = Math.max(EDGE_PADDING, containerRect.height - buttonRect.height - EDGE_PADDING)

      let bestX = currentRef.current.x
      let bestY = currentRef.current.y
      let bestScore = -1

      for (const angle of ESCAPE_ANGLES) {
        const cos = Math.cos(angle)
        const sin = Math.sin(angle)
        const rdx = dx * cos - dy * sin
        const rdy = dx * sin + dy * cos

        const newX = Math.min(
          maxX,
          Math.max(EDGE_PADDING, currentRef.current.x + rdx * ESCAPE_DISTANCE)
        )
        const newY = Math.min(
          maxY,
          Math.max(EDGE_PADDING, currentRef.current.y + rdy * ESCAPE_DISTANCE)
        )

        const score = Math.hypot(
          newX + buttonRect.width / 2 - relMouseX,
          newY + buttonRect.height / 2 - relMouseY
        )

        if (score > bestScore) {
          bestScore = score
          bestX = newX
          bestY = newY
        }
      }

      const targetDelta = Math.hypot(bestX - targetRef.current.x, bestY - targetRef.current.y)
      if (targetDelta < 12 && !urgent) return

      lastEscapeRef.current = now
      moveTo(bestX, bestY)
    },
    [activateFleeing, containerRef, moveTo]
  )

  const scheduleCheck = useCallback(
    (clientX: number, clientY: number) => {
      pointerRef.current = { x: clientX, y: clientY }
      if (checkRafRef.current !== null) return
      checkRafRef.current = requestAnimationFrame(() => {
        checkRafRef.current = null
        escapeFrom(pointerRef.current.x, pointerRef.current.y)
      })
    },
    [escapeFrom]
  )

  const handleHover = useCallback(
    (clientX: number, clientY: number) => {
      escapeFrom(clientX, clientY)
      scheduleCheck(clientX, clientY)
    },
    [escapeFrom, scheduleCheck]
  )

  useEffect(() => {
    const onMove = (e: PointerEvent) => scheduleCheck(e.clientX, e.clientY)
    const onTouch = (e: TouchEvent) => {
      const touch = e.touches[0]
      if (touch) scheduleCheck(touch.clientX, touch.clientY)
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('touchmove', onTouch, { passive: true })

    return () => {
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('touchmove', onTouch)
      if (checkRafRef.current !== null) cancelAnimationFrame(checkRafRef.current)
      if (animRafRef.current !== null) cancelAnimationFrame(animRafRef.current)
    }
  }, [scheduleCheck])

  return (
    <button
      ref={buttonRef}
      type="button"
      className="btn btn--secondary runaway-btn"
      onClick={(e) => {
        e.preventDefault()
        onClick?.()
      }}
      onPointerDown={(e) => e.preventDefault()}
      onPointerEnter={(e) => handleHover(e.clientX, e.clientY)}
      onMouseOver={(e) => handleHover(e.clientX, e.clientY)}
      onTouchStart={(e) => {
        const touch = e.touches[0]
        if (touch) handleHover(touch.clientX, touch.clientY)
      }}
    >
      No
    </button>
  )
}
