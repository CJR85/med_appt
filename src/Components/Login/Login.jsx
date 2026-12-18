import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Login.css'

function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
    setStatus('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!form.password.trim()) {
      nextErrors.password = 'Enter your password.'
    }

    setErrors(nextErrors)
    setStatus(
      Object.keys(nextErrors).length === 0
        ? 'Login details are valid.'
        : '',
    )
  }

  function handleReset() {
    setForm({ email: '', password: '' })
    setErrors({})
    setStatus('')
  }

  return (
    <div className="container auth-container">
      <div className="login-grid">
        <div className="login-text">
          <h2>Login</h2>
        </div>
        <div className="login-text">
          Are you a new member? <Link to="/signup">Sign Up Here</Link>
        </div>
        <br />
        <div className="login-form">
          <form onSubmit={handleSubmit} onReset={handleReset} noValidate>
            <div className="form-group">
              <label htmlFor="login-email">Email</label>
              <input
                type="email"
                name="email"
                id="login-email"
                required
                className="form-control"
                placeholder="Enter your email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'login-email-error' : undefined}
              />
              {errors.email && (
                <p className="form-error" id="login-email-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>
            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <input
                type="password"
                name="password"
                id="login-password"
                required
                className="form-control"
                placeholder="Enter your password"
                autoComplete="current-password"
                value={form.password}
                onChange={handleChange}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? 'login-password-error' : undefined
                }
              />
              {errors.password && (
                <p
                  className="form-error"
                  id="login-password-error"
                  role="alert"
                >
                  {errors.password}
                </p>
              )}
            </div>
            <div className="btn-group">
              <button
                type="submit"
                className="btn btn-primary mb-2 mr-1 waves-effect waves-light"
              >
                Login
              </button>
              <button
                type="reset"
                className="btn btn-danger mb-2 waves-effect waves-light"
              >
                Reset
              </button>
            </div>
            {status && (
              <p className="form-status" role="status">
                {status}
              </p>
            )}
            <br />
            <div className="login-text">Forgot Password?</div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
