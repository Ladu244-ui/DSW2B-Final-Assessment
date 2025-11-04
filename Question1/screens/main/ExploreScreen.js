import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const SAMPLE_HOTELS = [
  {
    id: '1',
    name: 'Grand Plaza Hotel',
    location: 'New York, USA',
    rating: 4.8,
    pricePerNight: 250,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
    description: 'Luxury hotel in the heart of Manhattan',
  },
  {
    id: '2',
    name: 'Seaside Resort',
    location: 'Miami, USA',
    rating: 4.5,
    pricePerNight: 180,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400',
    description: 'Beautiful beachfront property with ocean views',
  },
  {
    id: '3',
    name: 'Mountain Lodge',
    location: 'Aspen, USA',
    rating: 4.9,
    pricePerNight: 320,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400',
    description: 'Cozy mountain retreat with ski access',
  },
  {
    id: '4',
    name: 'City Center Inn',
    location: 'Chicago, USA',
    rating: 4.3,
    pricePerNight: 150,
    image: 'https://images.unsplash.com/photo-1455587734955-081b22074882?w=400',
    description: 'Modern hotel near downtown attractions',
  },
  {
    id: '5',
    name: 'Desert Oasis',
    location: 'Phoenix, USA',
    rating: 4.6,
    pricePerNight: 200,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400',
    description: 'Spa resort in the Arizona desert',
  },
];

export default function ExploreScreen({ navigation }) {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('none');

  useEffect(() => {
    setTimeout(() => {
      setHotels(SAMPLE_HOTELS);
      setLoading(false);
    }, 500);
  }, []);

  const sortHotels = (type) => {
    let sorted = [...hotels];
    
    switch(type) {
      case 'price-low':
        sorted.sort((a, b) => a.pricePerNight - b.pricePerNight);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.pricePerNight - a.pricePerNight);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        sorted = SAMPLE_HOTELS;
    }
    
    setHotels(sorted);
    setSortBy(type);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Icon 
          key={i} 
          name={i < fullStars ? 'star' : 'star-border'} 
          size={16} 
          color="#FFD700" 
        />
      );
    }
    return stars;
  };

  const renderHotelCard = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('HotelDetails', { hotel: item })}
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <Text style={styles.hotelName}>{item.name}</Text>
        <View style={styles.locationRow}>
          <Icon name="location-on" size={16} color="#666" />
          <Text style={styles.location}>{item.location}</Text>
        </View>
        <View style={styles.ratingRow}>
          {renderStars(item.rating)}
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.price}>${item.pricePerNight}</Text>
          <Text style={styles.perNight}> / night</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (hotels.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Icon name="hotel" size={64} color="#ccc" />
        <Text style={styles.emptyText}>No hotels available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.sortContainer}>
        <Text style={styles.sortLabel}>Sort by:</Text>
        <TouchableOpacity 
          style={[styles.sortButton, sortBy === 'price-low' && styles.sortButtonActive]}
          onPress={() => sortHotels('price-low')}
        >
          <Text style={[styles.sortButtonText, sortBy === 'price-low' && styles.sortButtonTextActive]}>
            Price (Low)
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.sortButton, sortBy === 'price-high' && styles.sortButtonActive]}
          onPress={() => sortHotels('price-high')}
        >
          <Text style={[styles.sortButtonText, sortBy === 'price-high' && styles.sortButtonTextActive]}>
            Price (High)
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.sortButton, sortBy === 'rating' && styles.sortButtonActive]}
          onPress={() => sortHotels('rating')}
        >
          <Text style={[styles.sortButtonText, sortBy === 'rating' && styles.sortButtonTextActive]}>
            Rating
          </Text>
        </TouchableOpacity>
      </View>
      
      <FlatList
        data={hotels}
        renderItem={renderHotelCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  emptyText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  sortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  sortLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 10,
    color: '#333',
  },
  sortButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
  },
  sortButtonActive: {
    backgroundColor: '#007AFF',
  },
  sortButtonText: {
    fontSize: 12,
    color: '#666',
  },
  sortButtonTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  listContent: {
    padding: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardImage: {
    width: '100%',
    height: 200,
  },
  cardContent: {
    padding: 15,
  },
  hotelName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  location: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingText: {
    marginLeft: 5,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  perNight: {
    fontSize: 14,
    color: '#666',
  },
});