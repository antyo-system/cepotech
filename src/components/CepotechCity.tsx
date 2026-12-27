import { useEffect, useRef } from 'react'
import { mountCepotechCity } from '../city/mountCepotechCity.js'
import '../city/cepotechCity.css'

export function CepotechCity() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    return mountCepotechCity(root)
  }, [])

  return (
    <div ref={rootRef} className="cepotech-city" id="kota">
      <div className="game-wrapper">
        <div className="top-bar">
          <button className="time-toggle" id="timeToggle" type="button" title="Ganti waktu">
            <span className="time-icon" id="timeIcon">
              ☀️
            </span>
            <span className="time-label" id="timeLabel">
              PAGI
            </span>
          </button>
        </div>

        <canvas
          id="gameCanvas"
          width={800}
          height={400}
          tabIndex={0}
          aria-label="Cepotech City. Gunakan panah kiri kanan untuk berjalan, spasi untuk lompat, dan klik untuk masuk gedung."
        />

        <div className="interact-prompt" id="interactPrompt">
          <div className="prompt-icon">!</div>
          <div className="prompt-text">CLICK</div>
        </div>

        <div className="dialog-overlay" id="dialogOverlay">
          <div className="dialog-box" role="dialog" aria-modal="true" aria-labelledby="dialogTitle">
            <button className="dialog-close-btn" id="dialogClose" type="button" aria-label="Tutup dialog">
              &times;
            </button>
            <div className="dialog-title">
              <span className="icon" id="dialogIcon">
                📕
              </span>
              <span id="dialogTitle">Judul</span>
            </div>
            <div className="dialog-content" id="dialogContent">
              Konten dialog
            </div>
            <div className="dialog-buttons" id="dialogButtons">
              <button className="dialog-btn secondary" id="btnSecondary" type="button">
                Tutup
              </button>
              <button className="dialog-btn primary" id="btnPrimary" type="button">
                OK
              </button>
            </div>
          </div>
        </div>

        <div className="ending-overlay" id="endingOverlay">
          <div className="ending-text">
            <p className="font-pixel text-[11px] leading-relaxed text-gold">
              Kamu telah menjelajahi Cepotech City
            </p>
            <p className="mt-3 text-slate">Siap bikin website untuk usahamu?</p>
          </div>
        </div>
      </div>

      <div className="mobile-controls">
        <button className="mobile-btn" id="btnLeft" type="button" aria-label="Gerak kiri">
          ◀
        </button>
        <button className="mobile-btn jump" id="btnJump" type="button" aria-label="Lompat">
          ▲
        </button>
        <button className="mobile-btn action" id="btnAction" type="button" aria-label="Masuk gedung">
          E
        </button>
        <button className="mobile-btn" id="btnRight" type="button" aria-label="Gerak kanan">
          ▶
        </button>
      </div>

      <p className="controls-hint">
        <span>←</span> <span>→</span> Jalan &nbsp; <span>Klik</span> Masuk gedung &nbsp;{' '}
        <span>Spasi</span> Lompat
      </p>
    </div>
  )
}
