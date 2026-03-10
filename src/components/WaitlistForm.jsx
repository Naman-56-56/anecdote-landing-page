function WaitlistForm({
  email,
  onEmailChange,
  onSubmit,
  status,
  message,
  eyebrow,
  title,
  description,
  buttonLabel,
  inputLabel,
  className = '',
}) {
  const isDisabled = status === 'submitting' || status === 'success'

  return (
    <div className={`waitlist-card ${className}`.trim()}>
      {eyebrow ? <p className="waitlist-eyebrow">{eyebrow}</p> : null}
      {title ? <h2 className="waitlist-title">{title}</h2> : null}
      {description ? <p className="waitlist-description">{description}</p> : null}

      <form onSubmit={onSubmit} className="waitlist-form">
        <label className="sr-only" htmlFor={inputLabel}>
          Email address
        </label>
        <div className="waitlist-input-row">
          <input
            id={inputLabel}
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            required
            disabled={isDisabled}
          />
          <button type="submit" disabled={isDisabled}>
            {status === 'submitting' ? 'Joining...' : buttonLabel}
          </button>
        </div>
      </form>

      {message ? <p className={`form-message ${status}`}>{message}</p> : null}
    </div>
  )
}

export default WaitlistForm