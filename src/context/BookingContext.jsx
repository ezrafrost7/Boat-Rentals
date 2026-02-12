import { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [booking, setBooking] = useState(null);

  function startBooking(boat, startDate, endDate) {
    const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
    setBooking({
      boat,
      startDate,
      endDate,
      days,
      totalPrice: days * boat.pricePerDay,
    });
  }

  function clearBooking() {
    setBooking(null);
  }

  return (
    <BookingContext.Provider value={{ booking, startBooking, clearBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  return useContext(BookingContext);
}
