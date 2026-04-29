import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TextInput, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import DestinationCard from '../components/DestinationCard';
import destinations from '../data/destinations.json';

export default function HomeScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceFilter, setPriceFilter] = useState('All');

  const categories = ['All', 'Mountain', 'Beach', 'Nature'];
  const priceRanges = ['All', 'Under $400', '$400-$600', 'Over $600'];

  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dest.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || dest.category === selectedCategory;
    
    let matchesPrice = true;
    if (priceFilter === 'Under $400') matchesPrice = dest.price < 400;
    else if (priceFilter === '$400-$600') matchesPrice = dest.price >= 400 && dest.price <= 600;
    else if (priceFilter === 'Over $600') matchesPrice = dest.price > 600;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
      <View style={styles.header}>
        <Text style={styles.title}>Discover</Text>
        <Text style={styles.emoji}>✈️</Text>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search destinations..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholderTextColor="#9CA3AF"
      />

      <View style={styles.filterWrapper}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.filterScrollContent}
        >
          {categories.map(cat => (
            <TouchableOpacity
              key={cat}
              style={[styles.filterChip, selectedCategory === cat && styles.filterChipActive]}
              onPress={() => setSelectedCategory(cat)}
              activeOpacity={0.7}
            >
              <Text style={[styles.filterText, selectedCategory === cat && styles.filterTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.filterWrapper}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScrollContent}
        >
          {priceRanges.map(range => (
            <TouchableOpacity
              key={range}
              style={[styles.filterChip, priceFilter === range && styles.filterChipActive]}
              onPress={() => setPriceFilter(range)}
              activeOpacity={0.7}
            >
              <Text style={[styles.filterText, priceFilter === range && styles.filterTextActive]}>
                {range}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredDestinations}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <DestinationCard 
            destination={item} 
            onPress={() => navigation.navigate('DestinationDetail', { destination: item })}
          />
        )}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingTop: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  emoji: {
    fontSize: 32,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    color: '#1F2937',
  },
  filterWrapper: {
    marginTop: 12,
  },
  filterScrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 4,
  },
  filterChip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterChipActive: {
    backgroundColor: '#6B5CE7',
    borderColor: '#6B5CE7',
  },
  filterText: {
    fontSize: 15,
    color: '#6B7280',
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  list: {
    padding: 20,
  },
});
