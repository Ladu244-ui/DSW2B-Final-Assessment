import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function BookingConfirmationScreen({ route, navigation }) {
  const { bookingData } = route.params;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleGoToProfile = () => {
    navigation.navigate('Profile');
  };

  const handleGoToExplore = () => {
    navigation.navigate('Explore');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.successHeader}>
        <View style={styles.iconContainer}>
          <Icon name="check-circle" size={80} color="#4CAF50" />
        </View>
        <Text style={styles.successTitle}>Booking Confirmed!</Text>
        <Text style={styles.successSubtitle}>
          Your reservation has been successfully confirmed
        </Text>
      </View>

      <View style={styles.bookingDetails}>
        <Text style={styles.detailsTitle}>Booking Details</Text>
        
        <View style={styles.hotelInfo}>
          <Text style={styles.hotelName}>{bookingData.hotelName}</Text>
          <Text style={styles.hotelLocation}>{bookingData.hotelLocation}</Text>
        </View>

        <View style={styles.detailsSection}>
          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <Icon name="event" size={24} color="#007AFF" />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Check-in</Text>
                <Text style={styles.detailValue}>{formatDate(bookingData.checkIn)}</Text>
              </View>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <Icon name="event-available" size={24} color="#007AFF" />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Check-out</Text>
                <Text style={styles.detailValue}>{formatDate(bookingData.checkOut)}</Text>
              </View>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <Icon name="hotel" size={24} color="#007AFF" />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Rooms</Text>
                <Text style={styles.detailValue}>{bookingData.rooms} {bookingData.rooms === 1 ? 'Room' : 'Rooms'}</Text>
              </View>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <Icon name="nights-stay" size={24} color="#007AFF" />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Duration</Text>
                <Text style={styles.detailValue}>{bookingData.nights} {bookingData.nights === 1 ? 'Night' : 'Nights'}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.costBreakdown}>
          <Text style={styles.costTitle}>Cost Breakdown</Text>
          <View style={styles.costRow}>
            <Text style={styles.costLabel}>Rate per night:</Text>
            <Text style={styles.costValue}>${bookingData.pricePerNight}</Text>
          </View>
          <View style={styles.costRow}>
            <Text style={styles.costLabel}>Nights × Rooms:</Text>
            <Text style={styles.costValue}>{bookingData.nights} × {bookingData.rooms}</Text>
          </View>
          <View style={styles.costDivider} />
          <View style={styles.costRow}>
            <Text style={styles.totalLabel}>Total Cost:</Text>
            <Text style={styles.totalValue}>${bookingData.totalCost}</Text>
          </View>
        </View>

        <View style={styles.bookingStatus}>
          <View style={styles.statusRow}>
            <Icon name="confirmation-number" size={20} color="#4CAF50" />
            <Text style={styles.statusText}>Status: Confirmed</Text>
          </View>
          <Text style={styles.bookingNote}>
            A confirmation email will be sent to your registered email address.
          </Text>
        </View>
      </View>

      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={styles.primaryButton}
          onPress={handleGoToProfile}
        >
          <Icon name="person" size={20} color="#fff" />
          <Text style={styles.primaryButtonText}>View My Bookings</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.secondaryButton}
          onPress={handleGoToExplore}
        >
          <Icon name="search" size={20} color="#007AFF" />
          <Text style={styles.secondaryButtonText}>Explore More Hotels</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  successHeader: {
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  iconContainer: {
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 10,
    textAlign: 'center',
  },
  successSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  bookingDetails: {
    backgroundColor: '#fff',
    margin: 15,
    borderRadius: 12,
    padding: 20,
  },
  detailsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  hotelInfo: {
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  hotelName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  hotelLocation: {
    fontSize: 14,
    color: '#666',
  },
  detailsSection: {
    marginBottom: 20,
  },
  detailRow: {
    marginBottom: 15,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailTextContainer: {
    marginLeft: 15,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 2,
  },
  costBreakdown: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  costTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  costRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  costLabel: {
    fontSize: 14,
    color: '#666',
  },
  costValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  costDivider: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  bookingStatus: {
    backgroundColor: '#e8f5e8',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4CAF50',
    marginLeft: 8,
  },
  bookingNote: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  actionButtons: {
    padding: 20,
    paddingBottom: 30,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  secondaryButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 8,
  },
  secondaryButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});