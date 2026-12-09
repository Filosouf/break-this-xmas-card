import { useState } from 'react'
import { isPusVenn, parseRoman, pw, toRoman } from './granbar.js'

export function MoodStep({ headingRef, values, errors, onBack, onNext }) {
  const [roman, setRoman] = useState(() => (values.mood != null ? toRoman(values.mood) : 'L'))
  const [reverse, setReverse] = useState('')
  const [alert, setAlert] = useState(null)
  const pusVenn = isPusVenn(pw(values))
  const n = parseRoman(roman)
  const rule10 = n !== null
  const normalized = roman.trim().toUpperCase()
  const rule11Applies = rule10 && !pusVenn
  const rule11 = reverse.trim().toUpperCase() === [...normalized].reverse().join('')
  const description = n === null ? '' : n < 25 ? 'Forsiktig optimisme' : n < 75 ? 'Godt på vei til gløgg' : 'Full nisseberedskap'
  const hasDigit = /\d/.test(roman)
  const yearEgg = roman.toUpperCase().includes('MMXXVI')

  function next() {
    setAlert(null)
    if (!rule10) {
      setAlert(`Regel 10 er ikke oppfylt. Gunnar forstår ikke «${roman}».`)
      return
    }
    if (rule11Applies && !rule11) {
      setAlert('Regel 11 er ikke oppfylt. Gunnar leser fortsatt fra høyre.')
      return
    }
    onNext(n)
  }

  return (
    <section className="form-page">
      <p className="eyebrow">Steg 3 · Avdeling for sesongmessige følelser</p>
      <h1 ref={headingRef} tabIndex={-1}>Mål din <em>julestemning.</em></h1>
      <p className="lead">Vi trenger en høyst uvitenskapelig måling før bordplasseringen. Ærlighet verdsettes. Overentusiasme referatføres.</p>
      <div className="mood-panel">
        <span className="mood-star" aria-hidden="true">✳</span>
        <label htmlFor="christmas-mood">Julestemning i romertall</label>
        <input type="text" id="christmas-mood" className="roman-input" autoComplete="off" value={roman}
          onChange={(event) => { setAlert(null); setRoman(event.target.value) }}
          aria-describedby={`mood-description monk-hint${hasDigit ? ' digit-hint' : ''}`} />
        <output className="mood-value" data-testid="roman-preview" aria-live="polite">
          {n === null ? '?' : `${normalized} = ${n}`}<span> / 100</span>
        </output>
        <p id="mood-description" className="mood-description">{description}</p>
        <p id="monk-hint" className="field-hint">Munkene skrev N når det ikke var noe å telle.</p>
        {hasDigit && <p id="digit-hint" className="field-hint">Gunnar regner ikke med arabiske tall i desember.</p>}
        <p data-rule="10" data-ok={String(rule10)} className={rule10 ? 'rule is-ok' : 'rule is-broken'}>
          Regel 10: Julestemningen oppgis i romertall, fra 0 til 100.
        </p>
        {rule11Applies && (
          <div className="reverse-box">
            <p data-rule="11" data-ok={String(rule11)} className={rule11 ? 'rule is-ok' : 'rule is-broken'}>
              Regel 11: Gunnar leser fra høyre. Bekreft stemningen ved å skrive det samme romertallet baklengs.
            </p>
            <label htmlFor="mood-reverse">Bekreft baklengs</label>
            <input type="text" id="mood-reverse" className="roman-input" autoComplete="off" value={reverse}
              onChange={(event) => { setAlert(null); setReverse(event.target.value) }} />
          </div>
        )}
        {pusVenn &&<p role="status" className="pus-rule">Regel 11 er opphevet. Pus stoler på deg.</p>}
        {yearEgg && (
          <p role="status" className="year-note">MMXXVI? Det er årstallet, ikke stemningen. Gunnar setter pris på presisjonen.</p>
        )}
      </div>
      {alert && <p className="field-error" role="alert">{alert}</p>}
      {errors.mood && <p className="field-error" role="alert">{errors.mood}</p>}
      <div className="form-actions">
        <button className="primary-button" type="button" onClick={next}>Videre til bordet <span aria-hidden="true">↗</span></button>
        <button className="text-button" type="button" onClick={onBack}>Tilbake til opplysningene</button>
      </div>
    </section>
  )
}
