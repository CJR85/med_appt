import { useId, useState } from 'react'
import './ReviewForm.css'

function ReviewForm({ consultation = {}, onSubmit }) {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submissionError, setSubmissionError] = useState('')
  const formId = useId()
  const details = consultation ?? {}

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    if (typeof onSubmit !== 'function') {
      setSubmissionError('Feedback submission is not configured yet.')
      return
    }

    onSubmit({
      rating: Number(formData.get('rating')),
      comments: formData.get('comments'),
      consultation: details,
    })
    setSubmissionError('')
    setIsSubmitted(true)
    setIsFormOpen(false)
  }

  return (
    <section
      aria-labelledby={`${formId}-title`}
      className="review-consultation"
    >
      <h2 className="review-consultation__title" id={`${formId}-title`}>
        Consultation details
      </h2>
      <dl className="review-consultation__details">
        <div>
          <dt>Doctor</dt>
          <dd>{consultation.doctorName ?? consultation.name ?? 'Not provided'}</dd>
        </div>
        <div>
          <dt>Specialty</dt>
          <dd>
            {consultation.doctorSpeciality ??
              consultation.speciality ??
              'Not provided'}
          </dd>
        </div>
        <div>
          <dt>Date</dt>
          <dd>
            {consultation.appointmentDate ? (
              <time dateTime={consultation.appointmentDate}>
                {consultation.appointmentDate}
              </time>
            ) : (
              'Not provided'
            )}
          </dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{consultation.appointmentTime ?? 'Not provided'}</dd>
        </div>
      </dl>

      <button
        aria-controls={`${formId}-form`}
        aria-expanded={isFormOpen}
        className="review-consultation__trigger"
        onClick={() => {
          setIsSubmitted(false)
          setSubmissionError('')
          setIsFormOpen((isOpen) => !isOpen)
        }}
        type="button"
      >
        {isFormOpen ? 'Close feedback form' : 'Leave feedback'}
      </button>

      {isFormOpen && (
        <form
          className="review-consultation__form"
          id={`${formId}-form`}
          onSubmit={handleSubmit}
        >
          <div className="review-consultation__field">
            <label htmlFor={`${formId}-rating`}>Rating</label>
            <select id={`${formId}-rating`} name="rating" required>
              <option value="">Select a rating</option>
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Very good</option>
              <option value="3">3 - Good</option>
              <option value="2">2 - Fair</option>
              <option value="1">1 - Poor</option>
            </select>
          </div>

          <div className="review-consultation__field">
            <label htmlFor={`${formId}-comments`}>Comments</label>
            <textarea
              id={`${formId}-comments`}
              maxLength={1000}
              name="comments"
              placeholder="Share details about your consultation"
              required
              rows={4}
            />
          </div>

          <button className="review-consultation__submit" type="submit">
            Submit feedback
          </button>
        </form>
      )}

      {submissionError && (
        <p className="review-consultation__error" role="alert">
          {submissionError}
        </p>
      )}
      {isSubmitted && (
        <p className="review-consultation__confirmation" role="status">
          Thank you for your feedback.
        </p>
      )}
    </section>
  )
}

export default ReviewForm
