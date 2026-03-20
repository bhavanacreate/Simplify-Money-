import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { fetchMetalData } from '../services/api';

const MetalCard = ({ metalName, onPress }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchMetalData(metalName);
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [metalName]);

  const handlePress = () => {
    if (data) {
      onPress(data);
    }
  };

  if (loading) {
    return (
      <View style={[styles.card, styles.center]}>
        <Text style={styles.title}>{metalName}</Text>
        <ActivityIndicator size="small" color="#0000ff" style={{ marginTop: 10 }} />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.card, styles.center]}>
        <Text style={styles.title}>{metalName}</Text>
        <Text style={styles.errorText}>Something went wrong.</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadData}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.7}>
      <Text style={styles.title}>{data.name}</Text>
      <Text style={styles.price}>₹{data.price} <Text style={styles.unit}>/ gram</Text></Text>
      <Text style={styles.updated}>Updated: {data.timestamp}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    marginVertical: 10,
    marginHorizontal: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minHeight: 120,
    justifyContent: 'center',
  },
  center: {
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  price: {
    fontSize: 18,
    color: '#28a745',
    fontWeight: '600',
    marginBottom: 6,
  },
  unit: {
    fontSize: 14,
    color: '#777',
    fontWeight: 'normal',
  },
  updated: {
    fontSize: 12,
    color: '#888',
  },
  loadingText: {
    marginTop: 8,
    color: '#666',
    fontSize: 14,
  },
  errorText: {
    color: '#dc3545',
    marginTop: 8,
    marginBottom: 10,
  },
  retryButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  retryText: {
    color: '#fff',
    fontWeight: '600',
  }
});

export default MetalCard;
