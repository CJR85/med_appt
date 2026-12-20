import { useEffect, useState } from 'react'
import './Notification.css'

function Notification({ appointment, isCancelled, children }) {
  const [hiddenAppointmentId, setHiddenAppointmentId] = useState(null)

  useEffect(() => {
    if (isCancelled && appointment) {
      // Sync local visibility with the appointment-cancellation signal.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHiddenAppointmentId(appointment.id)
    }
  }, [appointment, isCancelled])

  const isVisible =
    Boolean(appointment) && hiddenAppointmentId !== appointment.id

  return (
    <>
      {children}
      {isVisible && (
        <div
          aria-live="polite"
          className="appointment-notification"
          role="status"
        >
          <h2 className="appointment-notification__title">
            Appointment booked
          </h2>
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
      )}
    </>
  )
}

export default Notification
