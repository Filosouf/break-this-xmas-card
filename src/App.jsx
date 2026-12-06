import { useEffect, useRef, useState } from 'react'
import { Invitation } from './components/Invitation.jsx'
import { RegistrationForm } from './components/RegistrationForm.jsx'
import { Confirmation } from './components/Confirmation.jsx'
import './App.css'

const emptyRegistration = { name: '', contribution: '', guests: '1' }
const steps = ['Invitasjonen', 'Påmeldingen', 'Vel i havn']

export default function App() {
  const [page, setPage] = useState(0)
  const [registration, setRegistration] = useState({ ...emptyRegistration })
  const headingRef = useRef(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [page])

  function updateField(field, value) {
    setRegistration((current) => ({ ...current, [field]: value }))
  }

  function confirmRegistration(values) {
    setRegistration(values)
    setPage(2)
  }

  function startAgain() {
    setRegistration({ ...emptyRegistration })
    setPage(0)
  }

  return (
    <div className="site-shell">
      <header className="masthead">
        <a className="wordmark" href="#invitasjon" onClick={(event) => {
          event.preventDefault()
          setPage(0)
        }} aria-label="Granbar selskapslokale – til invitasjonen">
          <span className="wordmark-symbol" aria-hidden="true">✳</span>
          <span>GRANBAR<span className="wordmark-caption">SELSKAPSLOKALE & GOD VILJE</span></span>
        </a>
        <span className="masthead-note">En høytidelig uformell invitasjon</span>
      </header>

      <ol className="steps" aria-label="Steg i påmeldingen">
        {steps.map((label, index) => (
          <li key={label} className={index === page ? 'step is-current' : 'step'}
            aria-current={index === page ? 'step' : undefined}>
            <span className="step-number" aria-hidden="true">{index < page ? '✓' : `0${index + 1}`}</span>
            <span>{label}</span>
          </li>
        ))}
      </ol>

      <main className="invitation-card" id="invitasjon">
        {page === 0 && <Invitation headingRef={headingRef} onSignup={() => setPage(1)} />}
        {page === 1 && <RegistrationForm headingRef={headingRef} values={registration}
          onFieldChange={updateField} onBack={() => setPage(0)} onConfirm={confirmRegistration} />}
        {page === 2 && <Confirmation headingRef={headingRef} values={registration}
          onEdit={() => setPage(1)} onRestart={startAgain} />}
      </main>

      <footer className="site-footer">
        <span>Granbar · Et fiktivt gilde med ekte julestemning</span>
        <span>Ta med godt humør. Kvittering kreves ikke.</span>
      </footer>
    </div>
  )
}
