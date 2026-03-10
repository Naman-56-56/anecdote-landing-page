import { useState } from 'react'
import { supabase } from './lib/supabase'
import BrandStatement from './components/BrandStatement'
import FeatureImage from './components/FeatureImage'
import HeroSection from './components/HeroSection'
import WaitlistForm from './components/WaitlistForm'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle, submitting, success, error
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('submitting')
    setMessage('')

    try {
      const { error } = await supabase.from('waitlist').insert([{ email }])
      if (error) {
        throw error
      }
      setStatus('success')
      setMessage('Welcome to the Tarot Club. You’re on the list.')
      setEmail('')
    } catch (error) {
      setStatus('error')
      setMessage(error?.message || 'Something went wrong. Please try again.')
    }
  }

  return (
    <div className="app-shell">
      <HeroSection
        email={email}
        onEmailChange={setEmail}
        onSubmit={handleSubmit}
        status={status}
        message={message}
      />

      <main>
        <BrandStatement />
        <FeatureImage />

        <section className="cta-section fade-in fade-in-delay-3" aria-label="Final waitlist call to action">
          <div className="page-width cta-layout">
            <div className="cta-copy">
              <p className="section-kicker">Join the waitlist</p>
              <h2>Be first into the room when the collection opens.</h2>
              <p>
                Enter your email for early access to the launch, editorial notes, and release
                timing.
              </p>
            </div>

            <WaitlistForm
              email={email}
              onEmailChange={setEmail}
              onSubmit={handleSubmit}
              status={status}
              message={message}
              title="Private list access"
              description="Minimal updates. First access. No noise."
              buttonLabel="Join the waitlist"
              inputLabel="cta-email"
              className="cta-form"
            />
          </div>
        </section>
      </main>

      <footer className="site-footer">© 2026 anecdote. All Rights Reserved.</footer>
    </div>
  )
}

export default App
