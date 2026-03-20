import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MetalCard from '../components/MetalCard';

const METALS = ['Gold', 'Silver', 'Platinum', 'Palladium'];

const HomeScreen = ({ navigation }) => {
  const handleCardPress = (metalData) => {
    navigation.navigate('Details', { metalData });
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Live Spot Prices</Text>
          <Text style={styles.headerSubtitle}>Tap any metal to see details</Text>
        </View>
        
        {METALS.map((metal) => (
          <MetalCard 
            key={metal} 
            metalName={metal} 
            onPress={handleCardPress} 
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    paddingVertical: 10,
  },
  header: {
    paddingHorizontal: 16,
    marginBottom: 10,
    marginTop: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  }
});

export default HomeScreen;
