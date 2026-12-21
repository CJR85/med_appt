import './ProfileCard.css'

function getProfile() {
  return {
    name: sessionStorage.getItem('name') || 'Guest User',
    email: sessionStorage.getItem('email') || '',
    phone: sessionStorage.getItem('phone') || '',
    isSignedIn: Boolean(sessionStorage.getItem('auth-token')),
  }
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
  const profile = getProfile()

  return (
    <main className="profile-page">
      <article className="profile-card" aria-labelledby="profile-card-title">
        <div className="profile-card-banner" />
        <div className="profile-card-content">
          <div className="profile-card-avatar" aria-hidden="true">
            {getInitials(profile.name)}
          </div>
          <p className="profile-card-eyebrow">YOUR ACCOUNT</p>
          <h1 id="profile-card-title">{profile.name}</h1>
          <p className="profile-card-subtitle">
            {profile.isSignedIn ? 'Patient profile' : 'Profile preview'}
          </p>

          <div className="profile-card-divider" />
          <dl className="profile-card-details">
            <div className="profile-card-detail">
              <dt>Email address</dt>
              <dd>{profile.email || 'Not provided'}</dd>
            </div>
            <div className="profile-card-detail">
              <dt>Phone number</dt>
              <dd>{profile.phone || 'Not provided'}</dd>
            </div>
            <div className="profile-card-detail">
              <dt>Account status</dt>
              <dd>
                <span
                  className={`profile-card-status${profile.isSignedIn ? ' is-active' : ''}`}
                >
                  {profile.isSignedIn ? 'Signed in' : 'Not signed in'}
                </span>
              </dd>
            </div>
          </dl>
        </div>
      </article>
    </main>
  )
}

export default ProfileCard
