import { db } from './config';
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  Timestamp,
} from 'firebase/firestore';

const BOOKINGS_COLLECTION = 'bookings';

export async function createBooking(booking) {
  const docRef = await addDoc(collection(db, BOOKINGS_COLLECTION), {
    ...booking,
    startDate: Timestamp.fromDate(new Date(booking.startDate)),
    endDate: Timestamp.fromDate(new Date(booking.endDate)),
    createdAt: Timestamp.now(),
  });
  return docRef.id;
}

export async function getBookingsForBoat(boatId) {
  const q = query(
    collection(db, BOOKINGS_COLLECTION),
    where('boatId', '==', boatId)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    startDate: doc.data().startDate.toDate(),
    endDate: doc.data().endDate.toDate(),
  }));
}
