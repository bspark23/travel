import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './src/context/AuthContext';
import { WishlistProvider } from './src/context/WishlistContext';
import { TripProvider } from './src/context/TripContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <AuthProvider>
      <WishlistProvider>
        <TripProvider>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </TripProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}
