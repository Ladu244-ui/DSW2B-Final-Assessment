import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { auth, db } from '../../firebaseConfig';
import { collection, addDoc } from 'firebase/firestore';
import { validateBookingDates, calculateNights, calculateTotalCost } from '../../utils/validation';
import { useBooking } from '../../context/BookingContext';

export default function BookingScreen({ route, navigation }) {
  const { hotel } = route.params;
  
  const [checkInDate, setCheckInDate] = useState(new Date());
  const [checkOutDate, setCheckOutDate] = useState(new Date(Date.now() + 86400000));
  const [rooms, setRooms] = useState(1);
  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (!auth.currentUser) {
      Alert.alert(
        'Authentication Required',
        'Please sign in to make a booking',
        [
          {
            text: 'Go to Sign In',
            onPress: () => navigation.navigate('SignIn')
          }
        ]
      );
    }
  }, []);

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleCheckInChange = (event, selectedDate) => {
    setShowCheckInPicker(Platform.OS === 'ios');
    if (selectedDate) {
      setCheckInDate(selectedDate);
      if (checkOutDate <= selectedDate) {
        const newCheckOut = new Date(selectedDate);
        newCheckOut.setDate(newCheckOut.getDate() + 1);
        setCheckOutDate(newCheckOut);
      }
    }
  };

  const handleCheckOutChange = (event, selectedDate) => {
    setShowCheckOutPicker(Platform.OS === 'ios');
    if (selectedDate) {
      setCheckOutDate(selectedDate);
    }
  };

  const handleConfirmBooking = async () => {
    if (!auth.currentUser) {
      Alert.alert(
        'Authentication Required',
        'Please sign in to make a booking',
        [
          {
            text: 'Go to Sign In',
            onPress: () => navigation.navigate('SignIn')
          }
        ]
      );
      return;
    }
    
    const validation = validateBookingDates(checkInDate, checkOutDate);
    if (!validation.isValid) {
      Alert.alert('Invalid Dates', validation.message);
      return;
    }

    // Calculate totals
    const nights = calculateNights(checkInDate, checkOutDate);
    const totalCost = calculateTotalCost(hotel.pricePerNight, nights, rooms);

    Alert.alert(
      'Confirm Booking',
      `Hotel: ${hotel.name}\nLocation: ${hotel.location}\n\nCheck-in: ${formatDate(checkInDate)}\nCheck-out: ${formatDate(checkOutDate)}\nRooms: ${rooms}\nNights: ${nights}\n\nRate: $${hotel.pricePerNight} per night\nCalculation: $${hotel.pricePerNight} × ${nights} nights × ${rooms} rooms\n\nTotal Cost: $${totalCost}`,
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Confirm Booking',
          onPress: () => saveBooking(nights, totalCost),
          style: 'default'
        }
      ]
    );
  };

  const saveBooking = async (nights, totalCost) => {
    setLoading(true);

    try {
      const bookingData = {
        userId: auth.currentUser.uid,
        hotelId: hotel.id,
        hotelName: hotel.name,
        hotelLocation: hotel.location,
        checkIn: checkInDate.toISOString(),
        checkOut: checkOutDate.toISOString(),
        rooms: rooms,
        nights: nights,
        pricePerNight: hotel.pricePerNight,
        totalCost: totalCost,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      };

      console.log('💾 Saving booking to Firestore...', {
        userId: bookingData.userId,
        hotelName: bookingData.hotelName,
        totalCost: bookingData.totalCost,
      });

      // Save to Firestore
      const docRef = await addDoc(collection(db, 'bookings'), bookingData);
      
      console.log('✅ Booking saved successfully!');
      console.log('📄 Document ID:', docRef.id);
      console.log('📊 Booking Details:', bookingData);

      navigation.navigate('BookingConfirmation', { bookingData });
    } catch (error) {
      console.error('❌ Error saving booking:', error);
      console.error('Error details:', error.message);
      Alert.alert('Error', 'Failed to save booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const nights = calculateNights(checkInDate, checkOutDate);
  const totalCost = calculateTotalCost(hotel.pricePerNight, nights, rooms);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.hotelInfo}>
        <Text style={styles.hotelName}>{hotel.name}</Text>
        <Text style={styles.hotelLocation}>{hotel.location}</Text>
        <Text style={styles.pricePerNight}>${hotel.pricePerNight} / night</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Booking Details</Text>

        {/* Check-in Date */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Check-in Date</Text>
          <TouchableOpacity 
            style={styles.dateButton}
            onPress={() => setShowCheckInPicker(true)}
          >
            <Text style={styles.dateText}>{formatDate(checkInDate)}</Text>
          </TouchableOpacity>
          
          {showCheckInPicker && (
            <DateTimePicker
              value={checkInDate}
              mode="date"
              display="default"
              minimumDate={new Date()}
              onChange={handleCheckInChange}
            />
          )}
        </View>

        {/* Check-out Date */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Check-out Date</Text>
          <TouchableOpacity 
            style={styles.dateButton}
            onPress={() => setShowCheckOutPicker(true)}
          >
            <Text style={styles.dateText}>{formatDate(checkOutDate)}</Text>
          </TouchableOpacity>
          
          {showCheckOutPicker && (
            <DateTimePicker
              value={checkOutDate}
              mode="date"
              display="default"
              minimumDate={new Date(checkInDate.getTime() + 86400000)}
              onChange={handleCheckOutChange}
            />
          )}
        </View>

        {/* Number of Rooms */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Number of Rooms</Text>
          <View style={styles.roomSelector}>
            <TouchableOpacity 
              style={styles.roomButton}
              onPress={() => setRooms(Math.max(1, rooms - 1))}
            >
              <Text style={styles.roomButtonText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.roomCount}>{rooms}</Text>
            <TouchableOpacity 
              style={styles.roomButton}
              onPress={() => setRooms(Math.min(5, rooms + 1))}
            >
              <Text style={styles.roomButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Summary */}
      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Booking Summary</Text>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Check-in:</Text>
          <Text style={styles.summaryValue}>{formatDate(checkInDate)}</Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Check-out:</Text>
          <Text style={styles.summaryValue}>{formatDate(checkOutDate)}</Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Nights:</Text>
          <Text style={styles.summaryValue}>{nights}</Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Rooms:</Text>
          <Text style={styles.summaryValue}>{rooms}</Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Price per night:</Text>
          <Text style={styles.summaryValue}>${hotel.pricePerNight}</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>Total Cost:</Text>
          <Text style={styles.totalValue}>${totalCost}</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={[styles.confirmButton, loading && styles.confirmButtonDisabled]}
        onPress={handleConfirmBooking}
        disabled={loading}
      >
        <Text style={styles.confirmButtonText}>
          {loading ? 'Processing...' : 'Confirm Booking'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  hotelInfo: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  hotelName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  hotelLocation: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  pricePerNight: {
    fontSize: 18,
    fontWeight: '600',
    color: '#007AFF',
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 15,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  dateButton: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    backgroundColor: '#f9f9f9',
  },
  dateText: {
    fontSize: 16,
    color: '#333',
  },
  roomSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 10,
  },
  roomButton: {
    width: 40,
    height: 40,
    backgroundColor: '#007AFF',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  roomButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  roomCount: {
    fontSize: 24,
    fontWeight: 'bold',
    marginHorizontal: 30,
    color: '#333',
  },
  summary: {
    backgroundColor: '#fff',
    marginTop: 15,
    padding: 20,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#666',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 15,
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  confirmButton: {
    backgroundColor: '#007AFF',
    margin: 20,
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
  },
  confirmButtonDisabled: {
    opacity: 0.6,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});