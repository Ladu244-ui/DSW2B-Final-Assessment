import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../firebaseConfig';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';

const BookingContext = createContext();

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUserBookings = async () => {
    if (!auth.currentUser) {
      setBookings([]);
      return;
    }

    setLoading(true);
    try {
      const bookingsRef = collection(db, 'bookings');
      const q = query(
        bookingsRef, 
        where('userId', '==', auth.currentUser.uid),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const userBookings = [];
      
      querySnapshot.forEach((doc) => {
        userBookings.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      setBookings(userBookings);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  const addBooking = (newBooking) => {
    setBookings(prev => [newBooking, ...prev]);
  };

  const getBookingById = (bookingId) => {
    return bookings.find(booking => booking.id === bookingId);
  };

  const getUpcomingBookings = () => {
    const now = new Date();
    return bookings.filter(booking => {
      const checkInDate = new Date(booking.checkIn);
      return checkInDate >= now && booking.status === 'confirmed';
    });
  };

  const getPastBookings = () => {
    const now = new Date();
    return bookings.filter(booking => {
      const checkOutDate = new Date(booking.checkOut);
      return checkOutDate < now;
    });
  };

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        fetchUserBookings();
      } else {
        setBookings([]);
      }
    });

    return unsubscribe;
  }, []);

  const value = {
    bookings,
    loading,
    fetchUserBookings,
    addBooking,
    getBookingById,
    getUpcomingBookings,
    getPastBookings,
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};
