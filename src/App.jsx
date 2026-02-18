import { useState } from 'react'
import { supabase } from './lib/supabase'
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
    <div className="app-container">
      <div className="overlay"></div>
      <header className="top-header">
        <h1 className="brand-name">anecdote</h1>
      </header>
      <div className="content">
        <main>
          <div className="hero-text">
            <p>Welcome to the Tarot Club</p>
            <p>Five pieces. Each one a card.</p>
            <p>Each card a story.</p>
            <p className="highlight">Dropping early March.</p>
          </div>

          <div className="signup-container">
            <h2 className="signup-header">Sign up for early access</h2>
            <form onSubmit={handleSubmit} className="signup-form">
              <div className="input-group">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={status === 'submitting' || status === 'success'}
                />
                <button type="submit" disabled={status === 'submitting' || status === 'success'}>
                  {status === 'submitting' ? 'Joining...' : '→'}
                </button>
              </div>
            </form>
          </div>

          {message && <p className={`message ${status}`}>{message}</p>}
        </main>
      </div>
      <footer className="footer">© 2026 anecdote. All Rights Reserved.</footer>
    </div>
  )
}

export default App
