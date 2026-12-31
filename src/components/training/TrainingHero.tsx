import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { addPassiveScroll } from '../../lib/scroll'

interface TrainingHeroProps {
  onCTAClick?: (target: 'calculations' | 'base' | 'constructor') => void
}

export function TrainingHero({ onCTAClick }: TrainingHeroProps) {
  const heroRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const bg = heroRef.current?.querySelector<HTMLElement>('.ta-hero-bg')
    if (!bg) return

    let raf = 0
    const tick = () => {
      const top = heroRef.current?.getBoundingClientRect().top ?? 0
      bg.style.transform = `translate3d(0, ${-top * 0.08}px, 0)`
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(tick)
    }
    const removeScroll = addPassiveScroll(window, onScroll)
    tick()
    return () => {
      removeScroll()
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <section ref={heroRef} className="ta-hero ta-hero--training" aria-labelledby="training-hero-title">
      <div className="ta-hero-bg" aria-hidden="true" />
      <div className="ta-hero-glow" aria-hidden="true" />

      <div className="ta-hero-content">
        <span className="ta-hero-eyebrow">Practice · расчёты · база силовых</span>
        <h1 id="training-hero-title" className="ta-hero-title">
          Практика
          <br />
          <span className="ta-hero-title-accent">тренинга</span>
        </h1>
        <p className="ta-hero-sub">
          Расчёты 1ПМ, периодизация на 8 недель, база силовых и конструктор сплита.
          Введи рабочие веса — получи личный план с прогрессией.
        </p>

        <div className="ta-hero-cta">
          <button
            type="button"
            className="ta-btn ta-btn-glass"
            onClick={() => onCTAClick?.('calculations')}
          >
            Расчёты
          </button>
          <button
            type="button"
            className="ta-btn ta-btn-outline"
            onClick={() => onCTAClick?.('base')}
          >
            База силовых →
          </button>
        </div>
      </div>
    </section>
  )
}