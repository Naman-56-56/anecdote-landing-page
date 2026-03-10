import WaitlistForm from './WaitlistForm'

function HeroSection({ email, onEmailChange, onSubmit, status, message }) {
  return (
    <section className="hero-section fade-in" aria-label="Hero">
      <div className="hero-backdrop" />
      <div className="hero-content page-width">
        <div className="hero-copy">
          <p className="section-kicker">Spring launch 2026</p>
          <h1 className="hero-brand">anecdote</h1>
          <p className="hero-tagline">
            A fashion story told through five collectible pieces, each drawn from the symbolism
            of the tarot.
          </p>
        </div>

        <WaitlistForm
          email={email}
          onEmailChange={onEmailChange}
          onSubmit={onSubmit}
          status={status}
          message={message}
          eyebrow="Early access"
          title="Reserve your place before the first reveal"
          description="Join the private list for first look access, launch notes, and early purchase windows."
          buttonLabel="Join"
          inputLabel="hero-email"
          className="hero-form"
        />
      </div>
    </section>
  )
}

export default HeroSection