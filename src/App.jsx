import { useState, useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import './App.css'

const rows = 5
const seatsPerRow = 10
const seatPrice = 200

const movies = [
  {
    id: 'endgame',
    title: 'Avengers: Endgame',
    genre: 'Action / Sci-Fi',
    duration: '3h 1m',
    rating: 'PG-13',
    poster: 'https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg',
    times: ['10:00 AM', '1:00 PM', '4:00 PM', '7:00 PM', '10:00 PM'],
  },
  {
    id: 'lionking',
    title: 'The Lion King',
    genre: 'Animation / Adventure',
    duration: '1h 58m',
    rating: 'PG',
    poster: 'https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg',
    times: ['11:00 AM', '2:00 PM', '5:00 PM', '8:00 PM'],
  },
  {
    id: 'frozen',
    title: 'Frozen II',
    genre: 'Family / Fantasy',
    duration: '1h 44m',
    rating: 'PG',
    poster: 'https://upload.wikimedia.org/wikipedia/en/8/89/Frozen_II_(2019_animated_film).jpg',
    times: ['10:30 AM', '1:30 PM', '4:30 PM', '7:30 PM'],
  },
  {
    id: 'spiderman',
    title: 'Spider-Man: Far From Home',
    genre: 'Action / Adventure',
    duration: '2h 9m',
    rating: 'PG-13',
    poster: 'https://upload.wikimedia.org/wikipedia/en/b/bd/Spider-Man_Far_From_Home_poster.jpg',
    times: ['12:00 PM', '3:00 PM', '6:00 PM', '9:00 PM'],
  },
]

function App() {
  const [selectedMovie, setSelectedMovie] = useState(movies[0])
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [selectedSeats, setSelectedSeats] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [occupiedSeats, setOccupiedSeats] = useState([])
  const [bookingConfirmed, setBookingConfirmed] = useState(false)
  const [bookingId, setBookingId] = useState('')

  useEffect(() => {
    const occupied = []
    const totalSeats = rows * seatsPerRow
    const numOccupied = Math.floor(Math.random() * 20) + 10

    while (occupied.length < numOccupied) {
      const randomSeat = Math.floor(Math.random() * totalSeats)
      if (!occupied.includes(randomSeat)) {
        occupied.push(randomSeat)
      }
    }

    setOccupiedSeats(occupied)
  }, [])

  useEffect(() => {
    setTime('')
    setSelectedSeats([])
  }, [selectedMovie])

  const toggleSeat = (seatIndex) => {
    if (occupiedSeats.includes(seatIndex)) return

    setSelectedSeats((prev) =>
      prev.includes(seatIndex) ? prev.filter((s) => s !== seatIndex) : [...prev, seatIndex]
    )
  }

  const getSeatLabel = (index) => {
    const row = Math.floor(index / seatsPerRow) + 1
    const seat = (index % seatsPerRow) + 1
    return `${String.fromCharCode(64 + row)}${seat}`
  }

  const totalPrice = selectedSeats.length * seatPrice

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!selectedMovie || !date || !time || selectedSeats.length === 0 || !name || !email) {
      alert('Please complete the form and select at least one seat.')
      return
    }

    const today = new Date().toISOString().split('T')[0]
    if (date < today) {
      alert('Please select a valid date.')
      return
    }

    setBookingId('BK' + Date.now())
    setBookingConfirmed(true)
  }

  if (bookingConfirmed) {
    return (
      <>
        <Header />
        <div className="confirmation-shell">
          <div className="confirmation-card">
            <div className="confirmation-banner">Booking Confirmed</div>
            <div className="confirmation-body">
              <img src={selectedMovie.poster} alt={selectedMovie.title} className="confirmation-poster" />
              <div className="confirmation-details">
                <p><strong>Booking ID:</strong> {bookingId}</p>
                <p><strong>Movie:</strong> {selectedMovie.title}</p>
                <p><strong>Date:</strong> {date}</p>
                <p><strong>Time:</strong> {time}</p>
                <p><strong>Seats:</strong> {selectedSeats.map(getSeatLabel).join(', ')}</p>
                <p><strong>Total:</strong> ₹{totalPrice}</p>
                <p><strong>Name:</strong> {name}</p>
                <p><strong>Email:</strong> {email}</p>
                <p className="confirmation-note">Enjoy your show! Please arrive 15 minutes before the scheduled time.</p>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <div className="app-shell">
        <div className="hero-panel">
          <div>
            <p className="hero-tag">Now Showing</p>
            <h1>Secure the best seats for your movie night.</h1>
            <p className="hero-copy">
              Browse the latest releases, choose your preferred showtime, and select seats with a real theater layout.
            </p>
          </div>
        </div>

      <div className="app-grid">
        <section className="movie-panel">
          <div className="section-header">
            <h2>Choose a Movie</h2>
            <span>Tap a poster to select your show.</span>
          </div>

          <div className="movie-grid">
            {movies.map((item) => (
              <button
                key={item.id}
                className={`movie-card ${selectedMovie.id === item.id ? 'active' : ''}`}
                type="button"
                onClick={() => setSelectedMovie(item)}
              >
                <img src={item.poster} alt={item.title} />
                <div className="movie-meta">
                  <h3>{item.title}</h3>
                  <p>{item.genre}</p>
                  <div className="movie-info">
                    <span>{item.duration}</span>
                    <span>{item.rating}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="booking-panel">
          <div className="section-header">
            <h2>Book Tickets</h2>
            <span>{selectedMovie.title} • ₹{seatPrice} per seat</span>
          </div>

          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-row">
              <label htmlFor="date">Show Date</label>
              <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} required />
            </div>

            <div className="form-row">
              <label htmlFor="time">Show Time</label>
              <select id="time" value={time} onChange={(e) => setTime(e.target.value)} required>
                <option value="">Pick a time</option>
                {selectedMovie.times.map((showTime) => (
                  <option key={showTime} value={showTime}>{showTime}</option>
                ))}
              </select>
            </div>

            <div className="seat-selection-panel">
              <div className="screen">Screen</div>
              <div className="legend-row">
                <span><span className="legend-box available" /> Available</span>
                <span><span className="legend-box selected" /> Selected</span>
                <span><span className="legend-box occupied" /> Sold</span>
              </div>
              <div className="seat-grid">
                {Array.from({ length: rows * seatsPerRow }, (_, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`seat ${
                      occupiedSeats.includes(index)
                        ? 'occupied'
                        : selectedSeats.includes(index)
                        ? 'selected'
                        : 'available'
                    }`}
                    onClick={() => toggleSeat(index)}
                    disabled={occupiedSeats.includes(index)}
                  >
                    {getSeatLabel(index)}
                  </button>
                ))}
              </div>
              <div className="selected-summary">
                <p>Selected seats: {selectedSeats.length === 0 ? 'None' : selectedSeats.map(getSeatLabel).join(', ')}</p>
                <p>Total: <strong>₹{totalPrice}</strong></p>
              </div>
            </div>

            <div className="form-row">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div className="form-row">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>

            <button className="primary-button" type="submit">Confirm Booking</button>
          </form>
        </section>
      </div>
    </div>
    <Footer />
    </>
  )
}

export default App