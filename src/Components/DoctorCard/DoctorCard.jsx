import { useState } from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import AppointmentForm from '../AppointmentForm/AppointmentForm'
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
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [appointment, setAppointment] = useState(null)

  function handleAppointmentSubmit(bookingDetails) {
    setAppointment(bookingDetails)
    onBookAppointment?.(bookingDetails)
    setIsBookingOpen(false)
  }

  return (
    <>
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
              onClick={() => setIsBookingOpen(true)}
              type="button"
            >
              <div>Book Appointment</div>
              <div>No Booking Fee</div>
            </button>
            {appointment && (
              <p className="doctor-card-booking-confirmation" role="status">
                Appointment requested for {appointment.appointmentDate} at{' '}
                {appointment.appointmentTime}.
              </p>
            )}
          </div>
        </div>
      </article>
      <Popup
        contentStyle={{
          width: 'min(480px, calc(100% - 32px))',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: 0,
          border: 0,
          borderRadius: '8px',
        }}
        modal
        onClose={() => setIsBookingOpen(false)}
        open={isBookingOpen}
      >
        <div className="doctor-card-booking-modal">
          <div className="doctor-card-booking-modal-header">
            <h2 id="appointment-modal-title">Book an appointment</h2>
            <button
              aria-label="Close appointment form"
              className="doctor-card-booking-modal-close"
              onClick={() => setIsBookingOpen(false)}
              type="button"
            >
              ×
            </button>
          </div>
          <AppointmentForm
            doctorName={name}
            doctorSpeciality={speciality}
            onSubmit={handleAppointmentSubmit}
          />
        </div>
      </Popup>
    </>
  )
}

export default DoctorCard
