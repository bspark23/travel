import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    loadWishlist();
  }, []);

  const loadWishlist = async () => {
    try {
      const data = await AsyncStorage.getItem('wishlist');
      if (data) {
        setWishlist(JSON.parse(data));
      }
    } catch (error) {
      console.error('Error loading wishlist:', error);
    }
  };

  const addToWishlist = async (destination) => {
    const newWishlist = [...wishlist, destination];
    setWishlist(newWishlist);
    await AsyncStorage.setItem('wishlist', JSON.stringify(newWishlist));
  };

  const removeFromWishlist = async (destinationId) => {
    const newWishlist = wishlist.filter(item => item.id !== destinationId);
    setWishlist(newWishlist);
    await AsyncStorage.setItem('wishlist', JSON.stringify(newWishlist));
  };

  const isInWishlist = (destinationId) => {
    return wishlist.some(item => item.id === destinationId);
  };

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};
