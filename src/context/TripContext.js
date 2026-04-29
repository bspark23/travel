import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const TripContext = createContext();

export const TripProvider = ({ children }) => {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = async () => {
    try {
      const data = await AsyncStorage.getItem('trips');
      if (data) {
        setTrips(JSON.parse(data));
      }
    } catch (error) {
      console.error('Error loading trips:', error);
    }
  };

  const createTrip = async (trip) => {
    const newTrip = { ...trip, id: Date.now().toString(), destinations: [] };
    const newTrips = [...trips, newTrip];
    setTrips(newTrips);
    await AsyncStorage.setItem('trips', JSON.stringify(newTrips));
    return newTrip;
  };

  const addDestinationToTrip = async (tripId, destination) => {
    const newTrips = trips.map(trip => 
      trip.id === tripId 
        ? { ...trip, destinations: [...trip.destinations, destination] }
        : trip
    );
    setTrips(newTrips);
    await AsyncStorage.setItem('trips', JSON.stringify(newTrips));
  };

  return (
    <TripContext.Provider value={{ trips, createTrip, addDestinationToTrip }}>
      {children}
    </TripContext.Provider>
  );
};
