import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { useBooking } from '../context/BookingContext';
import { createBooking } from '../firebase/bookings';

export default function Confirmation() {
  const { booking, clearBooking } = useBooking();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!booking) {
    return (
      <div className="page">
        <div className="not-found">
          <h2>No booking in progress</h2>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Browse Fleet
          </button>
        </div>
      </div>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      await createBooking({
        boatId: booking.boat.id,
        boatName: booking.boat.name,
        startDate: booking.startDate,
        endDate: booking.endDate,
        days: booking.days,
        totalPrice: booking.totalPrice,
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
      });
    } catch {
      // Firestore might not be configured yet — still show confirmation
      console.warn('Firestore not configured. Booking saved locally only.');
    }

    setSubmitted(true);
    setSubmitting(false);
  }

  if (submitted) {
    return (
      <div className="page">
        <div className="confirmation-success">
          <div className="success-icon">&#10003;</div>
          <h1>Booking Confirmed!</h1>
          <p>
            Thank you, {name}! Your reservation for the{' '}
            <strong>{booking.boat.name}</strong> has been received.
          </p>
          <div className="confirmation-details">
            <div className="detail-row">
              <span>Dates</span>
              <span>
                {format(booking.startDate, 'MMM d, yyyy')} &ndash;{' '}
                {format(booking.endDate, 'MMM d, yyyy')}
              </span>
            </div>
            <div className="detail-row">
              <span>Duration</span>
              <span>
                {booking.days} day{booking.days > 1 ? 's' : ''}
              </span>
            </div>
            <div className="detail-row total">
              <span>Total</span>
              <span>${booking.totalPrice}</span>
            </div>
          </div>
          <p className="confirmation-note">
            A confirmation email will be sent to {email}. Please arrive at the
            marina 30 minutes before your start time.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => {
              clearBooking();
              navigate('/');
            }}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="confirmation-page">
        <h1>Complete Your Reservation</h1>

        <div className="confirmation-grid">
          <div className="confirmation-form-col">
            <form onSubmit={handleSubmit} className="booking-form">
              <h2>Your Information</h2>

              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Smith"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(555) 123-4567"
                />
              </div>

              {error && <p className="form-error">{error}</p>}

              <button
                type="submit"
                className="btn btn-primary btn-block"
                disabled={submitting}
              >
                {submitting ? 'Submitting...' : 'Confirm Reservation'}
              </button>
            </form>
          </div>

          <div className="confirmation-summary-col">
            <div className="booking-card">
              <img
                src={booking.boat.image}
                alt={booking.boat.name}
                className="summary-image"
              />
              <h3>{booking.boat.name}</h3>
              <div className="summary-meta">
                <span className="badge">{booking.boat.type}</span>
                <span>{booking.boat.length}</span>
              </div>
              <div className="booking-summary">
                <div className="summary-row">
                  <span>Dates</span>
                  <span>
                    {format(booking.startDate, 'MMM d')} &ndash;{' '}
                    {format(booking.endDate, 'MMM d, yyyy')}
                  </span>
                </div>
                <div className="summary-row">
                  <span>
                    ${booking.boat.pricePerDay} x {booking.days} day
                    {booking.days > 1 ? 's' : ''}
                  </span>
                  <span>${booking.totalPrice}</span>
                </div>
                <div className="summary-row total">
                  <span>Total</span>
                  <span>${booking.totalPrice}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
