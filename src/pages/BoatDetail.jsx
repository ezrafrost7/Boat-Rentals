import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import boats from '../data/boats';
import Calendar from '../components/Calendar';
import { useBooking } from '../context/BookingContext';
import { getBookingsForBoat } from '../firebase/bookings';

export default function BoatDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { startBooking } = useBooking();
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [bookedDates, setBookedDates] = useState([]);
  const [loading, setLoading] = useState(true);

  const boat = boats.find((b) => b.id === id);

  useEffect(() => {
    async function fetchBookings() {
      try {
        const bookings = await getBookingsForBoat(id);
        setBookedDates(
          bookings.map((b) => ({ start: b.startDate, end: b.endDate }))
        );
      } catch {
        // Firestore not configured yet — no booked dates
      } finally {
        setLoading(false);
      }
    }
    fetchBookings();
  }, [id]);

  if (!boat) {
    return (
      <div className="page">
        <div className="not-found">
          <h2>Boat not found</h2>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Back to Fleet
          </button>
        </div>
      </div>
    );
  }

  function handleRangeSelect(start, end) {
    setStartDate(start);
    setEndDate(end);
  }

  function handleBooking() {
    if (!startDate || !endDate) return;
    startBooking(boat, startDate, endDate);
    navigate('/confirm');
  }

  const days =
    startDate && endDate
      ? Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24))
      : 0;

  return (
    <div className="page">
      <div className="boat-detail">
        <button className="back-link" onClick={() => navigate('/')}>
          ← Back to Fleet
        </button>

        <div className="boat-detail-grid">
          <div className="boat-detail-image-col">
            <img src={boat.image} alt={boat.name} className="boat-detail-image" />
            <div className="boat-detail-info">
              <h1>{boat.name}</h1>
              <div className="boat-detail-meta">
                <span className="badge">{boat.type}</span>
                <span>{boat.length}</span>
                <span className="dot">·</span>
                <span>Up to {boat.capacity} guests</span>
              </div>
              <p className="boat-detail-desc">{boat.description}</p>
              <div className="boat-features">
                <h3>What's Included</h3>
                <ul>
                  {boat.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="boat-detail-booking-col">
            <div className="booking-card">
              <div className="booking-card-header">
                <span className="booking-price">${boat.pricePerDay}</span>
                <span className="booking-per-day">/ day</span>
              </div>

              <h3>Select Your Dates</h3>
              {loading ? (
                <div className="calendar-loading">Loading availability...</div>
              ) : (
                <Calendar
                  onRangeSelect={handleRangeSelect}
                  bookedDates={bookedDates}
                />
              )}

              {days > 0 && (
                <div className="booking-summary">
                  <div className="summary-row">
                    <span>
                      ${boat.pricePerDay} x {days} day{days > 1 ? 's' : ''}
                    </span>
                    <span>${days * boat.pricePerDay}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total</span>
                    <span>${days * boat.pricePerDay}</span>
                  </div>
                </div>
              )}

              <button
                className="btn btn-primary btn-block"
                disabled={!startDate || !endDate}
                onClick={handleBooking}
              >
                {startDate && endDate ? 'Reserve Now' : 'Select dates to book'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
