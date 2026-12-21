import { useId, useRef, useState } from 'react'
import './ReviewForm.css'

function ReviewForm({ consultation = {}, onSubmit }) {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [showWarning, setShowWarning] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    review: '',
    rating: '',
  })
  const [submittedReview, setSubmittedReview] = useState(null)
  const formId = useId()
  const details = consultation ?? {}
  const hasSubmittedRef = useRef(false)

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (hasSubmittedRef.current) {
      return
    }

    const rating = Number(formData.rating)

    if (
      !formData.name.trim() ||
      !formData.review.trim() ||
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 5
    ) {
      setShowWarning(true)
      return
    }

    const review = {
      name: formData.name.trim(),
      review: formData.review.trim(),
      rating,
      consultation: details,
    }

    onSubmit?.(review)
    hasSubmittedRef.current = true
    setSubmittedReview(review)
    setFormData({ name: '', review: '', rating: '' })
    setShowWarning(false)
    setIsFormOpen(false)
  }

  return (
    <section
      aria-labelledby={`${formId}-title`}
      className="review-consultation"
    >
      <h2 className="review-consultation__title" id={`${formId}-title`}>
        Provide feedback
      </h2>
      <h3 className="review-consultation__subtitle">Consultation details</h3>
      <dl className="review-consultation__details">
        <div>
          <dt>Doctor</dt>
          <dd>{details.doctorName ?? details.name ?? 'Not provided'}</dd>
        </div>
        <div>
          <dt>Specialty</dt>
          <dd>
            {details.doctorSpeciality ??
              details.speciality ??
              'Not provided'}
          </dd>
        </div>
        <div>
          <dt>Date</dt>
          <dd>
            {details.appointmentDate ? (
              <time dateTime={details.appointmentDate}>
                {details.appointmentDate}
              </time>
            ) : (
              'Not provided'
            )}
          </dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{details.appointmentTime ?? 'Not provided'}</dd>
        </div>
      </dl>

      <button
        aria-controls={`${formId}-form`}
        aria-expanded={isFormOpen}
        className="review-consultation__trigger"
        disabled={Boolean(submittedReview)}
        onClick={() => {
          setShowWarning(false)
          setIsFormOpen((isOpen) => !isOpen)
        }}
        type="button"
      >
        {isFormOpen ? 'Close feedback form' : 'Click Here'}
      </button>

      {isFormOpen && (
        <form
          className="review-consultation__form"
          id={`${formId}-form`}
          onSubmit={handleSubmit}
        >
          <h3 className="review-consultation__subtitle">
            Give your feedback
          </h3>
          {showWarning && (
            <p className="review-consultation__warning" role="alert">
              Please complete your name, rating, and review.
            </p>
          )}
          <div className="review-consultation__field">
            <label htmlFor={`${formId}-name`}>Name</label>
            <input
              autoComplete="name"
              id={`${formId}-name`}
              maxLength={100}
              name="name"
              onChange={handleChange}
              required
              type="text"
              value={formData.name}
            />
          </div>
          <div className="review-consultation__field">
            <label htmlFor={`${formId}-rating`}>Rating</label>
            <select
              id={`${formId}-rating`}
              name="rating"
              onChange={handleChange}
              required
              value={formData.rating}
            >
              <option value="">Select a rating</option>
              <option value="1">1 - Poor</option>
              <option value="2">2 - Fair</option>
              <option value="3">3 - Good</option>
              <option value="4">4 - Very good</option>
              <option value="5">5 - Excellent</option>
            </select>
          </div>

          <div className="review-consultation__field">
            <label htmlFor={`${formId}-review`}>Review</label>
            <textarea
              id={`${formId}-review`}
              maxLength={1000}
              name="review"
              onChange={handleChange}
              placeholder="Share details about your consultation"
              required
              rows={4}
              value={formData.review}
            />
          </div>

          <button
            className="review-consultation__submit"
            disabled={Boolean(submittedReview)}
            type="submit"
          >
            Submit
          </button>
        </form>
      )}

      {submittedReview && (
        <div
          aria-live="polite"
          className="review-consultation__confirmation"
          role="status"
        >
          <h3>Submitted review</h3>
          <p>
            <strong>{submittedReview.name}</strong> rated the consultation{' '}
            {submittedReview.rating} out of 5.
          </p>
          <p>{submittedReview.review}</p>
        </div>
      )}
    </section>
  )
}

export default ReviewForm
