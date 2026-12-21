import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import BookingConsultation from './Components/BookingConsultation'
import Landing_Page from './Components/Landing_Page/Landing_Page'
import Login from './Components/Login/Login'
import Navbar from './Components/Navbar/Navbar.jsx'
import Sign_Up from './Components/Sign_Up/Sign_Up'
import InstantConsultation from './Components/InstantConsultationBooking/InstantConsultation'
import Notification from './Components/Notification/Notification'
import ReviewForm from './Components/ReviewForm/ReviewForm'
import ProfileCard from './Components/ProfileCard/ProfileCard'
import ReportsLayout from './Components/ReportsLayout/ReportsLayout'

function App() {
  const [notificationAppointment, setNotificationAppointment] = useState(null)
  const [cancelledAppointmentId, setCancelledAppointmentId] = useState(null)

  function handleAppointmentBooked(appointment) {
    setNotificationAppointment(appointment)
    setCancelledAppointmentId(null)
  }

  function handleAppointmentCancelled(appointment) {
    setCancelledAppointmentId(appointment.id)
  }

  const activeConsultation =
    notificationAppointment?.id !== cancelledAppointmentId
      ? notificationAppointment
      : null

  return (
    <div className="App">
      <BrowserRouter>
        <Notification
          appointment={notificationAppointment}
          isCancelled={
            notificationAppointment?.id === cancelledAppointmentId
          }
        >
          <Navbar />
          <Routes>
            <Route path="/" element={<Landing_Page />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Sign_Up />} />
            <Route path="/profile" element={<ProfileCard />} />
            <Route path="/reports" element={<ReportsLayout />} />
            <Route
              path="/instant-consultation"
              element={<InstantConsultation />}
            />
            <Route
              path="/booking-consultation"
              element={
                <BookingConsultation
                  activeAppointment={activeConsultation}
                  onAppointmentBooked={handleAppointmentBooked}
                  onAppointmentCancelled={handleAppointmentCancelled}
                />
              }
            />
            <Route
              path="/review"
              element={<ReviewForm consultation={activeConsultation ?? {}} />}
            />
          </Routes>
        </Notification>
      </BrowserRouter>
    </div>
  )
}

export default App
