import './SignupButton.css'

// Verkstedets første inngrep: endre knappen her, uten å endre resten av siden.
export function SignupButton({ onClick }) {
  return (
    <button className="signup-button" type="button" onClick={onClick}>
      Meld dere på <span aria-hidden="true">↗</span>
    </button>
  )
}
