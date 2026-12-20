import { useEffect, useState } from 'react'
import './Notification.css'

function Notification({ appointment, isCancelled }) {
  const [isVisible, setIsVisible] = useState(Boolean(appointment))

  useEffect(() => {
    if (isCancelled) {
      // Sync local visibility with the appointment-cancellation signal.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsVisible(false)
    }
  }, [isCancelled])

  if (!appointment || !isVisible) {
    return null
  }

  return (
    <div aria-live="polite" className="appointment-notification" role="status">
      <h2 className="appointment-notification__title">Appointment booked</h2>
      <p>
        <strong>Patient:</strong> {appointment.patientName}
      </p>
      <p>
        <strong>Date:</strong>{' '}
        <time dateTime={appointment.appointmentDate}>
          {appointment.appointmentDate}
        </time>
      </p>
      <p>
        <strong>Time:</strong> {appointment.appointmentTime}
      </p>
    </div>
  )
}

export default Notification
