import { useEffect, useState } from 'react'
import DoctorCard from './DoctorCard/DoctorCard'
import FindDoctorSearch from './FindDoctorSearch/FindDoctorSearch'
import Notification from './Notification/Notification'
import './InstantConsultationBooking/InstantConsultation.css'

const doctorsUrl = 'https://api.npoint.io/9a5543d36f1460da2f63'

function BookingConsultation() {
  const [doctors, setDoctors] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [notificationAppointment, setNotificationAppointment] = useState(null)
  const [cancelledAppointmentId, setCancelledAppointmentId] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadDoctors() {
      try {
        const response = await fetch(doctorsUrl, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Doctor list request failed (${response.status}).`)
        }

        const data = await response.json()

        if (!Array.isArray(data)) {
          throw new Error('The doctor list response was not a valid list.')
        }

        setDoctors(data)
      } catch (error) {
        if (!controller.signal.aborted) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : 'Unable to load doctors. Please try again.',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadDoctors()
    return () => controller.abort()
  }, [])

  const filteredDoctors = doctors.filter((doctor) => {
    if (!doctor || typeof doctor !== 'object') {
      return false
    }

    const searchableDetails = [
      doctor.name,
      doctor.speciality,
      doctor.location,
      doctor.clinic,
    ]
      .map((detail) => String(detail ?? ''))
      .join(' ')
      .toLowerCase()

    return searchableDetails.includes(searchQuery.toLowerCase())
  })

  function handleSearch(searchText) {
    setSearchQuery(searchText.trim())
  }

  function handleAppointmentBooked(appointment) {
    setNotificationAppointment(appointment)
    setCancelledAppointmentId(null)
  }

  function handleAppointmentCancelled(appointment) {
    setCancelledAppointmentId(appointment.id)
  }

  return (
    <main className="searchpage-container">
      <Notification
        appointment={notificationAppointment}
        isCancelled={
          notificationAppointment?.id === cancelledAppointmentId
        }
        key={notificationAppointment?.id ?? 'empty'}
      />
      <FindDoctorSearch onSearch={handleSearch} />
      <section
        aria-live="polite"
        className="search-results-container booking-consultation-results"
      >
        {isLoading && <p>Loading doctors...</p>}
        {!isLoading && errorMessage && <p role="alert">{errorMessage}</p>}
        {!isLoading && !errorMessage && searchQuery && (
          <>
            <h2>
              {filteredDoctors.length} doctor
              {filteredDoctors.length === 1 ? '' : 's'} found
            </h2>
            <h3>Book or manage an appointment with a doctor</h3>
            {filteredDoctors.length > 0 ? (
              filteredDoctors.map((doctor, index) => (
                <DoctorCard
                  {...doctor}
                  key={doctor.id ?? `${doctor.name ?? 'doctor'}-${index}`}
                  onBookAppointment={handleAppointmentBooked}
                  onCancelAppointment={handleAppointmentCancelled}
                />
              ))
            ) : (
              <p>No doctors found for “{searchQuery}”.</p>
            )}
          </>
        )}
      </section>
    </main>
  )
}

export default BookingConsultation
