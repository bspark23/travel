import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { WishlistContext } from '../context/WishlistContext';

export default function DestinationDetailScreen({ route, navigation }) {
  const { destination } = route.params;
  const { isInWishlist, addToWishlist, removeFromWishlist } = useContext(WishlistContext);
  const [travelers, setTravelers] = useState(5);
  const inWishlist = isInWishlist(destination.id);

  const toggleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(destination.id);
    } else {
      addToWishlist(destination);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.imageContainer}>
          <Image source={{ uri: destination.image }} style={styles.image} />
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={styles.name}>{destination.name}</Text>
          <Text style={styles.location}>📍 {destination.location}</Text>
          
          <View style={styles.rating}>
            <Text style={styles.stars}>⭐⭐⭐⭐⭐</Text>
            <Text style={styles.ratingText}>{destination.rating}</Text>
          </View>

          <View style={styles.travelersContainer}>
            <TouchableOpacity 
              style={styles.counterButton}
              onPress={() => setTravelers(Math.max(1, travelers - 1))}
            >
              <Text style={styles.counterText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.travelersText}>{travelers}</Text>
            <TouchableOpacity 
              style={styles.counterButton}
              onPress={() => setTravelers(travelers + 1)}
            >
              <Text style={styles.counterText}>+</Text>
            </TouchableOpacity>
            <Text style={styles.durationText}>⏱️ {destination.duration}</Text>
          </View>

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{destination.description}</Text>

          <View style={styles.footer}>
            <View>
              <Text style={styles.priceLabel}>Price</Text>
              <Text style={styles.price}>${destination.price}/Package</Text>
            </View>
            <TouchableOpacity 
              style={styles.bookButton}
              onPress={() => navigation.navigate('Booking', { destination, travelers })}
            >
              <Text style={styles.bookButtonText}>Book Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.wishlistFab} onPress={toggleWishlist}>
        <Text style={styles.wishlistIcon}>{inWishlist ? '❤️' : '🤍'}</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 400,
    backgroundColor: '#C7BFF5',
  },
  backButton: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#1F2937',
  },
  content: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
    padding: 24,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  location: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 12,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  stars: {
    fontSize: 16,
    marginRight: 8,
  },
  ratingText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  travelersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  counterButton: {
    backgroundColor: '#6B5CE7',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '600',
  },
  travelersText: {
    fontSize: 20,
    fontWeight: '600',
    marginHorizontal: 20,
    color: '#1F2937',
  },
  durationText: {
    fontSize: 16,
    color: '#6B7280',
    marginLeft: 'auto',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 24,
    marginBottom: 24,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  priceLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6B5CE7',
  },
  bookButton: {
    backgroundColor: '#6B5CE7',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  wishlistFab: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  wishlistIcon: {
    fontSize: 28,
  },
});
