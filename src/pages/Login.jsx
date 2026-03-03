import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ThemeToggle from '../components/ThemeToggle.jsx'
import Input from '../components/Input.jsx'

const features = [
  'Real-time scan monitoring and alerts',
  'Centralized vulnerability triage',
  'Actionable remediation workflows',
]

function Login() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  })
  const [agreeTerms, setAgreeTerms] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!agreeTerms) {
      return
    }
    navigate('/dashboard')
  }

  return (
    <main className="login-page">
      <section className="login-layout">
        <aside className="login-brand-panel">
          <p className="brand-tag">FENRIR SECURITY</p>
          <h1>Secure every release with confidence.</h1>
          <p className="brand-copy">
            Track threats, prioritize findings, and keep engineering teams
            focused on the highest-impact fixes.
          </p>
          <ul className="feature-list">
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </aside>

        <section className="login-form-panel">
          <div className="login-card">
            <div className="login-card-header">
              <h2>Sign up</h2>
              <p>Create your account to continue to your dashboard.</p>
            </div>

            <div className="social-actions">
              <button type="button" className="social-btn">
                Continue with Apple
              </button>
              <button type="button" className="social-btn">
                Continue with Google
              </button>
              <button type="button" className="social-btn">
                Continue with Meta
              </button>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="name-row">
                <Input
                  id="firstName"
                  label="First name"
                  name="firstName"
                  placeholder="First name"
                  value={formData.firstName}
                  onChange={handleChange}
                  autoComplete="given-name"
                />
                <Input
                  id="lastName"
                  label="Last name"
                  name="lastName"
                  placeholder="Last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  autoComplete="family-name"
                />
              </div>
              <Input
                id="email"
                label="Email"
                name="email"
                type="email"
                placeholder="name@company.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
              />
              <Input
                id="password"
                label="Password"
                name="password"
                type="password"
                placeholder="Password (8+ characters)*"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                minLength={8}
              />

              <label className="remember-row" htmlFor="agreeTerms">
                <input
                  id="agreeTerms"
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(event) => setAgreeTerms(event.target.checked)}
                  required
                />
                <span>
                  I agree to the <a href="#">Terms</a> and{' '}
                  <a href="#">Privacy Policy</a>.
                </span>
              </label>

              <button type="submit" className="submit-btn">
                Create account
              </button>
            </form>
          </div>
          <ThemeToggle />
        </section>
      </section>
    </main>
  )
}

export default Login
