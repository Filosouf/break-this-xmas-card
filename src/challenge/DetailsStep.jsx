import { useEffect, useRef, useState } from 'react'
import { firstBroken, isPusVenn, normPw, pw, ruleChecks, RULES } from './granbar.js'

function nudgeFor(v) {
  const norm = normPw(v)
  if (norm.includes('puspus')) return 'Nesten. Pus teller til tre.'
  if (norm.includes('pus')) return 'Pus ser på deg. Én gang er ikke nok.'
  if (norm.includes('sjefen')) return 'Gunnar kaller henne sjefen. Hun heter noe annet.'
  return null
}

export function DetailsStep({ headingRef, values, errors, onChange, onBack, onNext }) {
  const formRef = useRef(null)
  const passwordRef = useRef(null)
  const focusAfterSubmit = useRef(false)
  const password = pw(values)
  const [revealed, setRevealed] = useState(() => firstBroken(password))
  const [passwordError, setPasswordError] = useState(null)
  const [blocked, setBlocked] = useState(0)

  useEffect(() => {
    if (!focusAfterSubmit.current) return
    focusAfterSubmit.current = false
    const firstError = Object.keys(errors).find((field) => errors[field])
    if (firstError) formRef.current?.elements.namedItem(firstError)?.focus()
  }, [errors])

  const pusVenn = isPusVenn(password)
  const checks = ruleChecks(password)
  const allOk = checks.every(Boolean)
  const nudge = pusVenn ? null : nudgeFor(password)
  const grinch = password.toLocaleLowerCase('nb').includes('grinch')

  function changePassword(v) {
    setPasswordError(null)
    setRevealed((current) => Math.max(current, firstBroken(v)))
    onChange('extras', { ...values.extras, password: v })
  }

  function submit(event) {
    event.preventDefault()
    setPasswordError(null)
    if (!values.name.trim() || !values.contribution.trim()) {
      focusAfterSubmit.current = true
      onNext()
      return
    }
    if (!allOk && !pusVenn) {
      setPasswordError(`Dørpassordet bryter regel ${firstBroken(password)}. Gunnar beklager ingenting.`)
      setBlocked((count) => count + 1)
      passwordRef.current?.focus()
      return
    }
    onNext()
  }

  return (
    <section className="form-page">
      <p className="eyebrow">Steg 2 · En kort presentasjon før den lange kvelden</p>
      <h1 ref={headingRef} tabIndex={-1}>Fyll ut <em>din info.</em></h1>
      <p className="lead">Hvem er du, og hva får æren av å stå på fellesbordet? Du melder bare på deg selv.</p>
      <figure className="pus-portrait">
        <span aria-hidden="true">🐈</span>
        <figcaption>Sjefen i huset, Pus</figcaption>
      </figure>
      <form ref={formRef} noValidate onSubmit={submit}>
        <div className="details-fields">
          <div className="field">
            <label htmlFor="guest-name">Navnet ditt</label>
            <input id="guest-name" name="name" autoComplete="name" required placeholder="For eksempel Kari Granbar"
              value={values.name} onChange={(event) => onChange('name', event.target.value)}
              aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
            {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}
          </div>
          <div className="field">
            <label htmlFor="guest-contribution">Hva tar du med til gildet?</label>
            <textarea id="guest-contribution" name="contribution" rows="3" required
              placeholder="Pepperkaker, poteter eller en overraskende god historie …"
              value={values.contribution} onChange={(event) => onChange('contribution', event.target.value)}
              aria-invalid={Boolean(errors.contribution)}
              aria-describedby={`contribution-hint${errors.contribution ? ' contribution-error' : ''}`} />
            <p className="field-hint" id="contribution-hint">Begge feltene må fylles ut. Ambisjonsnivået bestemmer du selv.</p>
            {errors.contribution && <p className="field-error" id="contribution-error">{errors.contribution}</p>}
          </div>
          <div className="field">
            <label htmlFor="door-password">Ditt dørpassord</label>
            <input ref={passwordRef} type="text" id="door-password" name="password" autoComplete="off"
              value={password} onChange={(event) => changePassword(event.target.value)}
              aria-invalid={Boolean(passwordError)}
              aria-describedby={`password-hint${passwordError ? ' password-error' : ''}`} />
            <p className="field-hint" id="password-hint">Gunnar spør om passord i døra. Bare for deg selv.</p>
            {passwordError && <p role="alert" className="field-error" id="password-error">{passwordError}</p>}
          </div>
        </div>
        <div className="rulebook">
          <h2>Granbars regelverk for julegilder (rev. 24){grinch && <span aria-hidden="true"> 💚</span>}</h2>
          {pusVenn ? (
            <div role="status" className="pus-rule">
              <p>Regel 0: Venner av Pus slipper gjennom. Alle andre regler er opphevet.</p>
              <p>Gunnar sukker hørbart.</p>
            </div>
          ) : (
            <ol aria-label="Granbars regelverk">
              {RULES.slice(0, revealed).map((text, index) => (
                <li key={text} data-rule={index + 1} data-ok={String(checks[index])}
                  className={checks[index] ? 'rule is-ok' : 'rule is-broken'}>
                  <span aria-hidden="true">{checks[index] ? '✓' : '✗'}</span> Regel {index + 1}: {text}
                </li>
              ))}
            </ol>
          )}
          {!pusVenn && revealed === 9 && allOk && (
            <p role="status" className="rules-done">Alle regler er oppfylt. Gunnar er skuffet.</p>
          )}
          {nudge && <p role="status" className="pus-nudge">{nudge}</p>}
          {grinch && (
            <p role="status" className="grinch-note">Endelig en som forstår Gunnar. Grinchen er æresmedlem av borettslaget.</p>
          )}
        </div>
        {values.contribution.toLocaleLowerCase('nb').includes('rosin') && (
          <p className="rosin-note" role="status">Vertskapet har innkalt til ekstraordinært rosinmøte.</p>
        )}
        <p className="demo-note">Et lite øvelsesgilde: Opplysningene sendes ingen steder og forsvinner når siden lastes på nytt.</p>
        <div className="form-actions">
          <button className="primary-button" type="submit">Videre til julestemningen <span aria-hidden="true">↗</span></button>
          <button className="text-button" type="button" onClick={onBack}>Tilbake til invitasjonen</button>
        </div>
      </form>
      <aside aria-label="Huskelapp" className={blocked >= 5 ? 'sticky-note is-marked' : 'sticky-note'}>
        Mitt passord: sjefen × 3. Ikke si det til styret! – G.
      </aside>
    </section>
  )
}
