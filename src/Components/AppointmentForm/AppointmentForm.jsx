import './AppointmentForm.css'

const timeSlots = [
  '9:00 AM',
  '10:00 AM',
  '11:00 AM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
]

function getTodayDate() {
  const today = new Date()
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60 * 1000,
  )

  return localDate.toISOString().slice(0, 10)
}

function AppointmentForm({ doctorName, doctorSpeciality, onSubmit }) {
  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    onSubmit?.({
      patientName: formData.get('patientName'),
      phoneNumber: formData.get('phoneNumber'),
      appointmentDate: formData.get('appointmentDate'),
      appointmentTime: formData.get('appointmentTime'),
    })
  }

  return (
    <form className="appointment-form" onSubmit={handleSubmit}>
      <p className="appointment-form__doctor">
        Booking with {doctorName}
        {doctorSpeciality ? ` · ${doctorSpeciality}` : ''}
      </p>

      <div className="appointment-form__field">
        <label htmlFor="appointment-patient-name">Patient name</label>
        <input
          autoComplete="name"
          id="appointment-patient-name"
          name="patientName"
          required
          type="text"
        />
      </div>

      <div className="appointment-form__field">
        <label htmlFor="appointment-phone-number">Phone number</label>
        <input
          autoComplete="tel"
          id="appointment-phone-number"
          name="phoneNumber"
          pattern="[+]?[0-9]{7,15}"
          required
          title="Enter 7 to 15 digits, optionally starting with a plus sign."
          type="tel"
        />
      </div>

      <div className="appointment-form__field">
        <label htmlFor="appointment-date">Appointment date</label>
        <input
          id="appointment-date"
          min={getTodayDate()}
          name="appointmentDate"
          required
          type="date"
        />
      </div>

      <fieldset className="appointment-form__time-slots">
        <legend>Choose a time slot</legend>
        <div className="appointment-form__time-options">
          {timeSlots.map((timeSlot) => (
            <label className="appointment-form__time-option" key={timeSlot}>
              <input
                name="appointmentTime"
                required
                type="radio"
                value={timeSlot}
              />
              <span>{timeSlot}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <button className="appointment-form__submit" type="submit">
        Confirm Appointment
      </button>
    </form>
  )
}

export default AppointmentForm
