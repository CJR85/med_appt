import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { API_URL } from '../../config'
import { clearAuthSession } from '../../auth'
import './ProfileCard.css'

function getErrorMessage(data, fallback) {
  const error = data?.error ?? data?.message
  if (Array.isArray(error)) {
    return error
      .map((item) => item?.msg ?? item?.message)
      .filter(Boolean)
      .join(' ')
  }
  return typeof error === 'string' ? error : fallback
}

async function readResponse(response, fallback) {
  let data
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    const error = new Error(
      getErrorMessage(data, `${fallback} (HTTP ${response.status}).`),
    )
    error.status = response.status
    throw error
  }

  return data
}

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function ProfileCard() {
  const [userDetails, setUserDetails] = useState(null)
  const [updatedDetails, setUpdatedDetails] = useState(null)
  const [editMode, setEditMode] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [status, setStatus] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const authtoken = sessionStorage.getItem('auth-token')
    if (!authtoken) {
      navigate('/login', { replace: true })
      return
    }

    const controller = new AbortController()

    async function fetchUserProfile() {
      try {
        const response = await fetch(`${API_URL}/api/auth/user`, {
          headers: { Authorization: `Bearer ${authtoken}` },
          signal: controller.signal,
        })
        const user = await readResponse(response, 'Unable to load your profile')
        setUserDetails(user)
        setUpdatedDetails(user)
      } catch (error) {
        if (controller.signal.aborted) {
          return
        }
        if (error instanceof Error && error.status === 401) {
          clearAuthSession()
          navigate('/login', { replace: true })
          return
        }
        setStatus(
          error instanceof Error ? error.message : 'Unable to load your profile.',
        )
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    fetchUserProfile()
    return () => controller.abort()
  }, [navigate])

  function handleInputChange(event) {
    const { name, value } = event.target
    setUpdatedDetails((currentDetails) => ({
      ...currentDetails,
      [name]: value,
    }))
    setStatus('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus('')

    const name = updatedDetails.name.trim()
    const phone = updatedDetails.phone.trim()
    if (name.length < 4) {
      setStatus('Name must be at least 4 characters.')
      return
    }
    if (!/^\d{10}$/.test(phone)) {
      setStatus('Enter a 10-digit phone number.')
      return
    }

    const authtoken = sessionStorage.getItem('auth-token')
    if (!authtoken) {
      clearAuthSession()
      navigate('/login', { replace: true })
      return
    }

    setIsSaving(true)
    try {
      const response = await fetch(`${API_URL}/api/auth/user`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${authtoken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, phone }),
      })
      const savedUser = await readResponse(
        response,
        'Unable to save your profile',
      )

      sessionStorage.setItem('name', savedUser.name)
      sessionStorage.setItem('phone', savedUser.phone)
      setUserDetails(savedUser)
      setUpdatedDetails(savedUser)
      setEditMode(false)
      setStatus('Your profile has been updated.')
    } catch (error) {
      if (error instanceof Error && error.status === 401) {
        clearAuthSession()
        navigate('/login', { replace: true })
        return
      }
      setStatus(
        error instanceof Error ? error.message : 'Unable to save your profile.',
      )
    } finally {
      setIsSaving(false)
    }
  }

  function handleCancel() {
    setUpdatedDetails(userDetails)
    setEditMode(false)
    setStatus('')
  }

  return (
    <main className="profile-page">
      {isLoading ? (
        <p className="profile-message" role="status">
          Loading your profile…
        </p>
      ) : userDetails ? (
        <article className="profile-card" aria-labelledby="profile-card-title">
          <div className="profile-card-banner" />
          <div className="profile-card-content">
            <div className="profile-card-avatar" aria-hidden="true">
              {getInitials(userDetails.name)}
            </div>
            <p className="profile-card-eyebrow">YOUR ACCOUNT</p>
            <h1 id="profile-card-title">{userDetails.name}</h1>
            <p className="profile-card-subtitle">Patient profile</p>

            <div className="profile-card-divider" />
            {editMode ? (
              <form className="profile-card-form" onSubmit={handleSubmit}>
                <label>
                  Email address
                  <input
                    type="email"
                    name="email"
                    value={updatedDetails.email}
                    disabled
                  />
                </label>
                <label>
                  Full name
                  <input
                    type="text"
                    name="name"
                    value={updatedDetails.name}
                    onChange={handleInputChange}
                    autoComplete="name"
                    minLength={4}
                    required
                  />
                </label>
                <label>
                  Phone number
                  <input
                    type="tel"
                    name="phone"
                    value={updatedDetails.phone}
                    onChange={handleInputChange}
                    autoComplete="tel"
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    required
                  />
                </label>
                <div className="profile-card-actions">
                  <button type="submit" disabled={isSaving}>
                    {isSaving ? 'Saving…' : 'Save changes'}
                  </button>
                  <button
                    type="button"
                    className="profile-card-cancel"
                    onClick={handleCancel}
                    disabled={isSaving}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <dl className="profile-card-details">
                  <div className="profile-card-detail">
                    <dt>Email address</dt>
                    <dd>{userDetails.email}</dd>
                  </div>
                  <div className="profile-card-detail">
                    <dt>Phone number</dt>
                    <dd>{userDetails.phone}</dd>
                  </div>
                  <div className="profile-card-detail">
                    <dt>Account status</dt>
                    <dd>
                      <span className="profile-card-status is-active">
                        Signed in
                      </span>
                    </dd>
                  </div>
                </dl>
                <button
                  className="profile-card-edit"
                  type="button"
                  onClick={() => {
                    setUpdatedDetails(userDetails)
                    setEditMode(true)
                    setStatus('')
                  }}
                >
                  Edit profile
                </button>
              </>
            )}
            {status && (
              <p
                className={`profile-card-message${status.includes('updated') ? ' is-success' : ''}`}
                role={status.includes('updated') ? 'status' : 'alert'}
              >
                {status}
              </p>
            )}
          </div>
        </article>
      ) : (
        <p className="profile-message" role="alert">
          {status || 'Unable to load your profile.'}
        </p>
      )}
    </main>
  )
}

export default ProfileCard
