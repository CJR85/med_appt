import './DoctorCard.css'

function DoctorCard({
  name,
  speciality,
  experience,
  ratings,
  profilePic,
  careerProfile,
  onBookAppointment,
}) {
  return (
    <article className="doctor-card-container">
      <div className="doctor-card-details-container">
        <div className="doctor-card-profile-image-container">
          {profilePic ? (
            <img src={profilePic} alt={`${name}'s profile`} />
          ) : (
            <svg
              aria-hidden="true"
              className="doctor-card-placeholder-image"
              viewBox="0 0 16 16"
            >
              <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
            </svg>
          )}
        </div>
        <div className="doctor-card-details">
          <h2 className="doctor-card-detail-name">{name}</h2>
          <p className="doctor-card-detail-speciality">{speciality}</p>
          <p className="doctor-card-detail-experience">
            {experience} years experience
          </p>
          <p className="doctor-card-detail-rating">Rating: {ratings}</p>
          {careerProfile && (
            <p className="doctor-card-career-profile">{careerProfile}</p>
          )}
        </div>
        <div className="doctor-card-booking">
          <button
            className="book-appointment-btn"
            onClick={onBookAppointment}
            type="button"
          >
            <div>Book Appointment</div>
            <div>No Booking Fee</div>
          </button>
        </div>
      </div>
    </article>
  )
}

export default DoctorCard
