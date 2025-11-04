export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  if (!password || password.length < 6) {
    return {
      isValid: false,
      message: 'Password must be at least 6 characters long'
    };
  }

  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);

  if (!hasUpperCase || !hasLowerCase || !hasNumber) {
    return {
      isValid: true,
      message: 'Consider using uppercase, lowercase, and numbers for a stronger password',
      isWeak: true
    };
  }

  return {
    isValid: true,
    message: 'Password is strong'
  };
};

export const validateBookingDates = (checkIn, checkOut) => {
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (checkInDate < today) {
    return {
      isValid: false,
      message: 'Check-in date cannot be in the past'
    };
  }

  if (checkOutDate <= checkInDate) {
    return {
      isValid: false,
      message: 'Check-out date must be after check-in date'
    };
  }

  return {
    isValid: true,
    message: 'Dates are valid'
  };
};

export const calculateNights = (checkIn, checkOut) => {
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  const diffTime = Math.abs(checkOutDate - checkInDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

export const calculateTotalCost = (pricePerNight, nights, rooms = 1) => {
  return pricePerNight * nights * rooms;
};
