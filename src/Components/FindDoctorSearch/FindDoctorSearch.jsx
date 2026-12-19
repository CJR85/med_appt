import { useEffect, useRef, useState } from 'react'
import './FindDoctorSearch.css'

const specialties = [
  'Dentist',
  'Gynecologist/obstetrician',
  'General Physician',
  'Dermatologist',
  'Ear-nose-throat (ENT) Specialist',
  'Homeopath',
  'Ayurveda',
]

function FindDoctorSearch({ onSearch }) {
  const [searchText, setSearchText] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const searchRef = useRef(null)

  const matchingSpecialties = specialties.filter((specialty) =>
    specialty.toLowerCase().includes(searchText.trim().toLowerCase()),
  )

  useEffect(() => {
    function handleOutsidePointerDown(event) {
      if (!searchRef.current?.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handleOutsidePointerDown)
    return () =>
      document.removeEventListener('pointerdown', handleOutsidePointerDown)
  }, [])

  function selectSpecialty(specialty) {
    setSearchText(specialty)
    setIsOpen(false)
    onSearch?.(specialty)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const query = searchText.trim()

    if (query) {
      setIsOpen(false)
      onSearch?.(query)
    }
  }

  return (
    <form
      className="find-doctor-search"
      onSubmit={handleSubmit}
      ref={searchRef}
      role="search"
    >
      <label className="find-doctor-search__visually-hidden" htmlFor="doctor-specialty">
        Find a doctor by specialty
      </label>
      <div className="find-doctor-search__control">
        <input
          id="doctor-specialty"
          type="search"
          autoComplete="off"
          aria-autocomplete="list"
          aria-controls="doctor-specialty-options"
          aria-expanded={isOpen && matchingSpecialties.length > 0}
          className="find-doctor-search__input"
          onBlur={() => setIsOpen(false)}
          onChange={(event) => {
            setSearchText(event.target.value)
            setIsOpen(true)
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search doctors, clinics, hospitals, etc."
          value={searchText}
        />
        <button
          aria-label="Search specialties"
          className="find-doctor-search__submit"
          type="submit"
        >
          <svg
            aria-hidden="true"
            className="find-doctor-search__search-icon"
            viewBox="0 0 24 24"
          >
            <circle cx="10.5" cy="10.5" r="7.5" />
            <path d="m16 16 6 6" />
          </svg>
        </button>
      </div>
      {isOpen && matchingSpecialties.length > 0 && (
        <ul
          className="find-doctor-search__suggestions"
          id="doctor-specialty-options"
          role="listbox"
        >
          {matchingSpecialties.map((specialty) => (
            <li key={specialty} role="option" aria-selected="false">
              <button
                className="find-doctor-search__suggestion"
                onClick={() => selectSpecialty(specialty)}
                onMouseDown={(event) => event.preventDefault()}
                type="button"
              >
                <span
                  aria-hidden="true"
                  className="find-doctor-search__suggestion-icon"
                >
                  <svg viewBox="0 0 24 24">
                    <circle cx="10.5" cy="10.5" r="6.5" />
                    <path d="m15.5 15.5 5 5" />
                  </svg>
                </span>
                <span className="find-doctor-search__specialty">
                  {specialty}
                </span>
                <span className="find-doctor-search__category">Speciality</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </form>
  )
}

export default FindDoctorSearch
