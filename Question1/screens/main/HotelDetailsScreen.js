import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Image, StyleSheet, TouchableOpacity, Modal, TextInput, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { auth, db } from '../../firebaseConfig';
import { collection, addDoc, query, where, getDocs, onSnapshot } from 'firebase/firestore';
import axios from 'axios';

export default function HotelDetailsScreen({ route, navigation }) {
  const { hotel } = route.params;
  const [reviews, setReviews] = useState([]);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, text: '' });
  const [hasReviewed, setHasReviewed] = useState(false);
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    loadReviews();
    loadWeather();
  }, []);

  const loadReviews = () => {
    // Sample reviews
    const sampleReviews = [
      {
        id: '1',
        userName: 'John Doe',
        rating: 5,
        text: 'Amazing hotel! The staff was incredibly friendly and the rooms were spotless.',
        date: '2025-10-15',
      },
      {
        id: '2',
        userName: 'Jane Smith',
        rating: 4,
        text: 'Great location and comfortable beds. Would definitely recommend!',
        date: '2025-10-20',
      },
    ];
    setReviews(sampleReviews);

    setHasReviewed(false);
  };

  const loadWeather = async () => {
    try {

      const city = hotel.location.split(',')[0];
      
   
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_API_KEY&units=metric`
      );
      
      setWeather(response.data);
    } catch (error) {
      console.error('Error fetching weather:', error);
    }
  };

  const handleAddReview = async () => {
    if (!auth.currentUser) {
      Alert.alert('Error', 'You must be logged in to add a review');
      return;
    }

    if (!newReview.text.trim()) {
      Alert.alert('Error', 'Please enter a review');
      return;
    }

    try {
      const reviewData = {
        hotelId: hotel.id,
        userId: auth.currentUser.uid,
        userName: auth.currentUser.displayName || auth.currentUser.email,
        rating: newReview.rating,
        text: newReview.text.trim(),
        date: new Date().toISOString(),
      };

      console.log('⭐ Saving review to Firestore...', {
        hotelId: reviewData.hotelId,
        userName: reviewData.userName,
        rating: reviewData.rating,
      });

      // Add to Firestore
      const docRef = await addDoc(collection(db, 'reviews'), reviewData);
      
      console.log('✅ Review saved successfully!');
      console.log('📄 Document ID:', docRef.id);
      console.log('📝 Review Details:', reviewData);

      // Add to local state for immediate UI update
      setReviews([{
        ...reviewData,
        id: docRef.id,
        date: new Date().toLocaleDateString(),
      }, ...reviews]);

      setShowReviewModal(false);
      setNewReview({ rating: 5, text: '' });
      setHasReviewed(true);
      Alert.alert('Success', 'Thank you for your review!');
    } catch (error) {
      console.error('❌ Error saving review:', error);
      console.error('Error details:', error.message);
      Alert.alert('Error', 'Failed to submit review');
    }
  };

  const handleBookNow = () => {
    if (!auth.currentUser) {
      Alert.alert('Sign In Required', 'Please sign in to book this hotel', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign In', onPress: () => navigation.navigate('SignIn') }
      ]);
      return;
    }
    
    navigation.navigate('Booking', { hotel });
  };

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <Icon 
        key={i} 
        name={i < rating ? 'star' : 'star-border'} 
        size={20} 
        color="#FFD700" 
      />
    ));
  };

  const renderReviewStars = (rating, onPress) => {
    return Array(5).fill(0).map((_, i) => (
      <TouchableOpacity key={i} onPress={() => onPress && onPress(i + 1)}>
        <Icon 
          name={i < rating ? 'star' : 'star-border'} 
          size={32} 
          color="#FFD700" 
        />
      </TouchableOpacity>
    ));
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: hotel.image }} style={styles.headerImage} />
      
      <View style={styles.content}>
        <Text style={styles.hotelName}>{hotel.name}</Text>
        
        <View style={styles.locationRow}>
          <Icon name="location-on" size={20} color="#666" />
          <Text style={styles.location}>{hotel.location}</Text>
        </View>
        
        <View style={styles.ratingRow}>
          {renderStars(Math.floor(hotel.rating))}
          <Text style={styles.ratingText}>{hotel.rating} / 5.0</Text>
        </View>
        
        {weather && (
          <View style={styles.weatherCard}>
            <Icon name="wb-sunny" size={24} color="#FFA500" />
            <Text style={styles.weatherText}>
              Current weather: {Math.round(weather.main.temp)}°C, {weather.weather[0].description}
            </Text>
          </View>
        )}
        
        <Text style={styles.description}>{hotel.description}</Text>
        
        <View style={styles.priceSection}>
          <Text style={styles.priceLabel}>Price per night</Text>
          <Text style={styles.price}>${hotel.pricePerNight}</Text>
        </View>
        
        <TouchableOpacity 
          style={[
            styles.bookButton, 
            !auth.currentUser && styles.bookButtonDisabled
          ]} 
          onPress={handleBookNow}
        >
          <Text style={styles.bookButtonText}>
            {auth.currentUser ? 'Book Now' : 'Sign In to Book'}
          </Text>
        </TouchableOpacity>
        
        <View style={styles.reviewsSection}>
          <Text style={styles.sectionTitle}>Reviews ({reviews.length})</Text>
          
          {!hasReviewed && (
            <TouchableOpacity 
              style={styles.addReviewButton}
              onPress={() => setShowReviewModal(true)}
            >
              <Icon name="add" size={20} color="#007AFF" />
              <Text style={styles.addReviewText}>Add Review</Text>
            </TouchableOpacity>
          )}
          
          {reviews.length === 0 ? (
            <Text style={styles.noReviews}>No reviews yet. Be the first to review!</Text>
          ) : (
            reviews.map((review) => (
              <View key={review.id} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewAuthor}>{review.userName}</Text>
                  <Text style={styles.reviewDate}>{review.date}</Text>
                </View>
                <View style={styles.reviewRating}>
                  {renderStars(review.rating)}
                </View>
                <Text style={styles.reviewText}>{review.text}</Text>
              </View>
            ))
          )}
        </View>
      </View>
      
      {/* Add Review Modal */}
      <Modal
        visible={showReviewModal}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Review</Text>
              <TouchableOpacity onPress={() => setShowReviewModal(false)}>
                <Icon name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            
            <Text style={styles.modalLabel}>Your Rating</Text>
            <View style={styles.starSelector}>
              {renderReviewStars(newReview.rating, (rating) => 
                setNewReview({ ...newReview, rating })
              )}
            </View>
            
            <Text style={styles.modalLabel}>Your Review</Text>
            <TextInput
              style={styles.reviewInput}
              placeholder="Share your experience..."
              multiline
              numberOfLines={4}
              value={newReview.text}
              onChangeText={(text) => setNewReview({ ...newReview, text })}
            />
            
            <TouchableOpacity 
              style={styles.submitButton}
              onPress={handleAddReview}
            >
              <Text style={styles.submitButtonText}>Submit Review</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerImage: {
    width: '100%',
    height: 300,
  },
  content: {
    padding: 20,
  },
  hotelName: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  location: {
    fontSize: 16,
    color: '#666',
    marginLeft: 5,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  ratingText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  weatherCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8E1',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  weatherText: {
    marginLeft: 10,
    fontSize: 14,
    color: '#666',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#666',
    marginBottom: 20,
  },
  priceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  priceLabel: {
    fontSize: 16,
    color: '#666',
  },
  price: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  bookButton: {
    backgroundColor: '#007AFF',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
  },
  bookButtonDisabled: {
    backgroundColor: '#ccc',
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  reviewsSection: {
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  addReviewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    marginBottom: 20,
    justifyContent: 'center',
  },
  addReviewText: {
    marginLeft: 8,
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  noReviews: {
    textAlign: 'center',
    color: '#999',
    fontSize: 16,
    marginVertical: 20,
  },
  reviewCard: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  reviewAuthor: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  reviewDate: {
    fontSize: 14,
    color: '#999',
  },
  reviewRating: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  reviewText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#666',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  modalLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  starSelector: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  reviewInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    textAlignVertical: 'top',
    marginBottom: 20,
    minHeight: 100,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});