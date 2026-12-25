import React, { useEffect, useId, useRef, useState } from 'react'
import Icon from './Icon'
import useDialog from '../hooks/useDialog'

export default function ActivationScreen({ onActivated, revoked, overlay, onClose }) {
  const [key, setKey] = useState('')
  const [error, setError] = useState('')
  const [activating, setActivating] = useState(false)
  const dialogRef = useRef(null)
  const fieldRef = useRef(null)
  const id = useId()
  const fieldId = `${id}-key`
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  // Ca overlay e un dialog (focus tinut inauntru, Escape inchide, focusul revine);
  // ca ecran de prima pornire e o pagina obisnuita (ref ramane gol).
  // Cat timp cheia se verifica nu se inchide: altfel o eroare n-ar mai fi vazuta.
  const inchide = () => {
    if (!activating) onClose?.()
  }
  const { titleId, dialogProps } = useDialog(dialogRef, { onClose: inchide, initialFocus: 'textarea' })

  useEffect(() => {
    fieldRef.current?.focus()
  }, [])

  async function handleActivate(e) {
    e.preventDefault()
    if (!key.trim() || activating) return
    setActivating(true)
    setError('')
    try {
      const res = await window.serviceAuto.license.activate(key.trim())
      if (res.ok) onActivated()
      else setError(res.error.message)
    } catch (err) {
      setError(err?.message || 'Activarea a eșuat. Încearcă din nou.')
    } finally {
      setActivating(false)
      fieldRef.current?.focus()
    }
  }

  function handleKeyDown(e) {
    if (e.key !== 'Enter' || !(e.ctrlKey || e.metaKey)) return
    // Fara stopPropagation, Ctrl+Enter ar ajunge si la scurtaturile aplicatiei de dedesubt.
    e.stopPropagation()
    handleActivate(e)
  }

  return (
    <div className={`activation-screen${overlay ? ' activation-overlay' : ''}`}>
      <div className="activation-card" ref={overlay ? dialogRef : null} {...(overlay ? dialogProps : {})}>
        <div className="activation-brand">
          <span className="brand-mark">
            <Icon name="wrench" size={18} />
          </span>
          <span>Service Auto</span>
        </div>
        <h1 id={titleId}>Activare licență</h1>
        {revoked ? (
          <p className="activation-notice">
            Licența curentă a fost revocată. Dacă ai primit o cheie nouă, introdu-o mai jos.
          </p>
        ) : (
          <p className="activation-intro">Introdu cheia de licență primită pentru a folosi aplicația.</p>
        )}
        <form onSubmit={handleActivate}>
          <label htmlFor={fieldId}>Cheie de licență</label>
          <textarea
            id={fieldId}
            ref={fieldRef}
            value={key}
            onChange={(e) => setKey(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Lipește aici cheia de licență..."
            rows={5}
            spellCheck={false}
            autoComplete="off"
            readOnly={activating}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={error ? `${errorId} ${hintId}` : hintId}
          />
          {error && (
            <p className="activation-error" id={errorId} role="alert">
              {error}
            </p>
          )}
          <p className="activation-hint" id={hintId}>
            Ctrl+Enter activează.
          </p>
          <div className="activation-actions">
            {onClose && (
              <button type="button" onClick={inchide} disabled={activating}>
                Închide
              </button>
            )}
            <button type="submit" className="btn-primary" disabled={activating || !key.trim()} aria-busy={activating}>
              {activating ? 'Se activează...' : 'Activează'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
