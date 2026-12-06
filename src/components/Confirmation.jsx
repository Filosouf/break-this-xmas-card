export function Confirmation({ headingRef, values, onEdit, onRestart }) {
  return (
    <section className="confirmation-page">
      <span className="confirmation-seal" aria-hidden="true">✓</span>
      <p className="eyebrow">En stol er høyst symbolsk reservert</p>
      <h1 ref={headingRef} tabIndex={-1}>Du er <em>påmeldt!</em></h1>
      <p className="lead">Vertskapet trekker pusten dypt, finner frem flere tallerkener og gleder seg på sitt eget vis.</p>

      <dl className="registration-summary">
        <div><dt>Følgets kontaktperson</dt><dd>{values.name}</dd></div>
        <div><dt>Antall til bords</dt><dd>{values.guests} {values.guests === '1' ? 'gjest' : 'gjester'}</dd></div>
        <div><dt>Med til fellesbordet</dt><dd>{values.contribution}</dd></div>
      </dl>

      <div className="confirmation-reminder">
        <strong>12. desember · kl. 18.00 · Salong Granbar</strong>
        <p>Vi sees bak den store granen. Følg lyden av forsiktig klirring.</p>
      </div>
      <p className="demo-note">Dette er en demonstrasjon. Ingen virkelig påmelding er sendt, ingen e-post er på vei, og ingen stol er faktisk reservert.</p>

      <div className="form-actions">
        <button className="primary-button" type="button" onClick={onEdit}>Endre opplysninger</button>
        <button className="text-button" type="button" onClick={onRestart}>Start på nytt</button>
      </div>
    </section>
  )
}
