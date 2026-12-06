import { useState } from 'react'

export function RegistrationForm({ headingRef, values, onFieldChange, onBack, onConfirm }) {
  const [errors, setErrors] = useState({})

  function changeField(event) {
    const { name, value } = event.target
    onFieldChange(name, value)
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  function submit(event) {
    event.preventDefault()
    const nextErrors = {}
    const name = values.name.trim()
    const contribution = values.contribution.trim()
    const guests = Number(values.guests)

    if (!name) nextErrors.name = 'Skriv inn navnet ditt, så vet vi hvem vi skal ønske velkommen.'
    if (!contribution) nextErrors.contribution = 'Fortell hva dere tar med til gildet.'
    if (!values.guests.trim() || !Number.isInteger(guests) || guests < 1) {
      nextErrors.guests = 'Oppgi et helt antall gjester på minst 1, inkludert deg selv.'
    }

    setErrors(nextErrors)
    const firstInvalidField = Object.keys(nextErrors)[0]
    if (firstInvalidField) {
      event.currentTarget.elements.namedItem(firstInvalidField)?.focus()
      return
    }
    onConfirm({ name, contribution, guests: String(guests) })
  }

  return (
    <section className="form-page">
      <p className="eyebrow">Et lite skjema før de store selskapelighetene</p>
      <h1 ref={headingRef} tabIndex={-1}>Fyll ut <em>din info.</em></h1>
      <p className="lead">Hvem kommer, hvor mange stoler trenger dere, og hva får æren av å stå på fellesbordet?</p>

      <form noValidate onSubmit={submit}>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="guest-name">Navnet ditt <span>(kontaktperson)</span></label>
            <input id="guest-name" name="name" autoComplete="name" required
              placeholder="For eksempel Kari Granbar" value={values.name} onChange={changeField}
              aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
            {errors.name && <p id="name-error" className="field-error">{errors.name}</p>}
          </div>

          <div className="field">
            <label htmlFor="guest-count">Hvor mange kommer?</label>
            <input id="guest-count" name="guests" type="number" min="1" step="1" inputMode="numeric" required
              value={values.guests} onChange={changeField} aria-invalid={Boolean(errors.guests)}
              aria-describedby={`guests-hint${errors.guests ? ' guests-error' : ''}`} />
            <p id="guests-hint" className="field-hint">Tell med deg selv. Nisser på genseren teller ikke.</p>
            {errors.guests && <p id="guests-error" className="field-error">{errors.guests}</p>}
          </div>

          <div className="field field-wide">
            <label htmlFor="guest-contribution">Hva tar dere med til gildet?</label>
            <textarea id="guest-contribution" name="contribution" rows="3" required
              placeholder="Pepperkaker, poteter eller en overraskende god historie …"
              value={values.contribution} onChange={changeField}
              aria-invalid={Boolean(errors.contribution)}
              aria-describedby={`contribution-hint${errors.contribution ? ' contribution-error' : ''}`} />
            <p id="contribution-hint" className="field-hint">Alle feltene må fylles ut. Ambisjonsnivået bestemmer dere selv.</p>
            {errors.contribution && <p id="contribution-error" className="field-error">{errors.contribution}</p>}
          </div>
        </div>

        <p className="demo-note">Et lite øvelsesgilde: Dette er en demonstrasjon. Opplysningene sendes ingen steder og forsvinner når siden lastes på nytt.</p>

        <div className="form-actions">
          <button className="primary-button" type="submit">Bekreft påmelding <span aria-hidden="true">↗</span></button>
          <button className="text-button" type="button" onClick={onBack}>Tilbake til invitasjonen</button>
        </div>
      </form>
    </section>
  )
}
