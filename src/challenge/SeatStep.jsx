import { useEffect, useRef, useState } from 'react'
import { isPusVenn, pw } from './granbar.js'

export function SeatStep({ headingRef, values, errors, seats, onChange, onBack, onNext }) {
  const [catPlace, setCatPlace] = useState(() => {
    if (isPusVenn(pw(values))) return 'basket'
    return values.seat ?? 'hidden'
  })
  const [status, setStatus] = useState('')
  const [alert, setAlert] = useState(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [nei, setNei] = useState(0)
  const dragStart = useRef(null)
  const basketRef = useRef(null)
  const dialogTitleRef = useRef(null)

  useEffect(() => {
    if (dialogOpen) dialogTitleRef.current?.focus()
  }, [dialogOpen])

  function pickSeat(seat) {
    if (catPlace === 'hidden') {
      setCatPlace(seat)
      setStatus(`Regel 12: Pus har lagt seg på bordet og vokter plass ${seat}. Hun flytter seg ikke for hvem som helst.`)
      return
    }
    if (catPlace !== 'basket') {
      setStatus(`Pus vokter fortsatt plass ${catPlace}.`)
      return
    }
    onChange('seat', seat)
  }

  function pointerDown(event) {
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    dragStart.current = { x: event.clientX, y: event.clientY }
  }

  function pointerMove(event) {
    if (!dragStart.current) return
    const dx = event.clientX - dragStart.current.x
    const dy = event.clientY - dragStart.current.y
    event.currentTarget.style.transform = `translate(${dx}px, ${dy}px)`
  }

  function pointerUp(event) {
    event.currentTarget.style.transform = ''
    const start = dragStart.current
    dragStart.current = null
    if (!start) return
    const distance = Math.hypot(event.clientX - start.x, event.clientY - start.y)
    if (distance < 8) {
      setStatus(catPlace === 'basket' ? 'Prrr.' : `Pus vokter plass ${catPlace}. Hun må bæres, ikke klappes.`)
      return
    }
    if (catPlace === 'basket') return
    const rect = basketRef.current?.getBoundingClientRect()
    if (rect && event.clientX >= rect.left - 24 && event.clientX <= rect.right + 24
      && event.clientY >= rect.top - 24 && event.clientY <= rect.bottom + 24) {
      setCatPlace('basket')
      setAlert(null)
      setStatus('Pus sover i kurven. Regel 12 er oppfylt. Velg plass på nytt.')
    }
  }

  function confirm() {
    setAlert(null)
    if (values.seat === null) {
      onNext()
      return
    }
    if (catPlace !== 'basket') {
      setAlert('Regel 12 er ikke oppfylt. Pus må ligge i kurven før du bekrefter.')
      return
    }
    setDialogOpen(true)
  }

  function stayHome() {
    setDialogOpen(false)
    setStatus(nei === 0 ? 'Klokt. Plassen din står fortsatt ledig.' : 'Gunnar noterer din visdom.')
    setNei((count) => count + 1)
  }

  const pus = catPlace !== 'hidden' && (
    <span role="img" aria-label="Katten Pus" data-pus={catPlace === 'basket' ? 'basket' : 'table'} draggable={false}
      className={catPlace === 'basket' ? 'pus pus-basket' : 'pus pus-table'}
      onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp}>
      🐈
    </span>
  )

  return (
    <section className="form-page">
      <p className="eyebrow">Steg 4 · Bordplasseringsnemnda har ordet</p>
      <h1 ref={headingRef} tabIndex={-1}>Finn din <em>plass.</em></h1>
      <p className="lead">Åtte stoler, én viktig avgjørelse. Velg én plass til deg selv. Alle har omtrent like god utsikt til potetene.</p>
      <div className="table-scene" role="group" aria-label="Velg én bordplass">
        <div className="dinner-table" aria-hidden="true"><span>GRANBARS</span><strong>julebord</strong><span>DU ER NESTEN I MÅL</span></div>
        {seats.map((seat) => (
          <button type="button" key={seat} className={`seat seat-${seat}`} aria-label={`Plass ${seat}`}
            aria-pressed={values.seat === seat} onClick={() => pickSeat(seat)}>
            <span aria-hidden="true">{seat}</span>
          </button>
        ))}
        {catPlace !== 'hidden' && catPlace !== 'basket' && pus}
      </div>
      <div className="basket-row" ref={basketRef}>
        <div role="img" aria-label="Kattekurv" className="basket">🧺</div>
        {catPlace === 'basket' && pus}
      </div>
      {catPlace !== 'hidden' && <p className="basket-hint">Pus elsker kurven sin. Hun må bare bæres dit.</p>}
      <p className="seat-choice" aria-live="polite">{values.seat === null ? 'Ingen plass valgt ennå.' : `Du har valgt plass ${values.seat}. God utsikt til hyggen.`}</p>
      <p role="status" className="pus-status">{status}</p>
      {alert && <p role="alert" className="field-error" data-testid="seat-rule-alert">{alert}</p>}
      {errors.seat && <p className="field-error" role="alert">{errors.seat}</p>}
      <p className="demo-note">Bordet er fiktivt. Ingen plasser reserveres i virkeligheten.</p>
      <div className="form-actions">
        <button className="primary-button" type="button" onClick={confirm}>Bekreft påmelding <span aria-hidden="true">↗</span></button>
        <button className="text-button" type="button" onClick={onBack}>Tilbake til julestemningen</button>
      </div>
      {dialogOpen && (
        <div role="dialog" aria-labelledby="rule13-title" className="rule13">
          <h2 id="rule13-title" ref={dialogTitleRef} tabIndex={-1}>Regel 13: Det blir altså folk?</h2>
          <p>Gunnar har gjort det riktige valget stort for deg.</p>
          <div className="rule13-actions">
            <button className="primary-button" type="button" onClick={stayHome}>Nei, jeg blir hjemme</button>
            <button className="text-button" type="button" onClick={() => onNext()}>Ja, dessverre</button>
          </div>
        </div>
      )}
    </section>
  )
}
