import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { requestAuth, saveAuthSession } from '../../auth'
import './Sign_Up.css'

const initialForm = {
  name: '',
  phone: '',
  email: '',
  password: '',
  confirmPassword: '',
}

function Sign_Up() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()

  function handleChange(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
    setStatus('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus('')

    const nextErrors = {}
    if (form.name.trim().length < 4) {
      nextErrors.name = 'Name must be at least 4 characters.'
    }
    if (!/^\d{10}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Enter a 10-digit phone number.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (form.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.'
    }
    if (!form.confirmPassword || form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = 'Passwords must match.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setIsSubmitting(true)
    try {
      const token = await requestAuth('register', {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        phone: form.phone.trim(),
      })

      saveAuthSession(token, {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      })
      navigate('/')
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : 'Unable to register.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleReset() {
    setForm(initialForm)
    setErrors({})
    setStatus('')
  }

  return (
    <div className="container auth-container" style={{ marginTop: '5%' }}>
      <div className="signup-grid">
        <div className="signup-text">
          <h1>Sign Up</h1>
        </div>
        <div className="signup-text1" style={{ textAlign: 'left' }}>
          Already a member? <Link to="/login">Login</Link>
        </div>
        <div className="signup-form">
          <form onSubmit={handleSubmit} onReset={handleReset} noValidate>
            <div className="form-group">
              <label htmlFor="signup-name">Name</label>
              <input
                type="text"
                name="name"
                id="signup-name"
                required
                minLength={4}
                className="form-control"
                placeholder="Enter your name"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'signup-name-error' : undefined}
              />
              {errors.name && (
                <p className="form-error" id="signup-name-error" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="signup-phone">Phone</label>
              <input
                type="tel"
                name="phone"
                id="signup-phone"
                required
                pattern="[0-9]{10}"
                className="form-control"
                placeholder="Enter your 10-digit phone number"
                autoComplete="tel"
                value={form.phone}
                onChange={handleChange}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={
                  errors.phone ? 'signup-phone-error' : undefined
                }
              />
              {errors.phone && (
                <p className="form-error" id="signup-phone-error" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="signup-email">Email</label>
              <input
                type="email"
                name="email"
                id="signup-email"
                required
                className="form-control"
                placeholder="Enter your email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? 'signup-email-error' : undefined
                }
              />
              {errors.email && (
                <p className="form-error" id="signup-email-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="signup-password">Password</label>
              <input
                type="password"
                name="password"
                id="signup-password"
                required
                minLength={8}
                className="form-control"
                placeholder="Enter a password (at least 8 characters)"
                autoComplete="new-password"
                value={form.password}
                onChange={handleChange}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? 'signup-password-error' : undefined
                }
              />
              {errors.password && (
                <p
                  className="form-error"
                  id="signup-password-error"
                  role="alert"
                >
                  {errors.password}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="signup-confirm-password">Confirm password</label>
              <input
                type="password"
                name="confirmPassword"
                id="signup-confirm-password"
                required
                className="form-control"
                placeholder="Re-enter your password"
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={handleChange}
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={
                  errors.confirmPassword
                    ? 'signup-confirm-password-error'
                    : undefined
                }
              />
              {errors.confirmPassword && (
                <p
                  className="form-error"
                  id="signup-confirm-password-error"
                  role="alert"
                >
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <div className="btn-group">
              <button
                type="submit"
                className="btn btn-primary mb-2 mr-1 waves-effect waves-light"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
              <button
                type="reset"
                className="btn btn-danger mb-2 waves-effect waves-light"
              >
                Reset
              </button>
            </div>
            {status && (
              <p className="form-error" role="alert">
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}

export default Sign_Up
