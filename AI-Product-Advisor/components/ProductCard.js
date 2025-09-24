import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ProductCard = ({ product }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.features}>{product.features}</Text>
      <Text style={styles.reason}>{product.reason}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f0f4f7',
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
  },
  title: { fontSize: 18, fontWeight: 'bold' },
  features: { fontSize: 14, marginVertical: 4 },
  reason: { fontSize: 14, fontStyle: 'italic', color: '#555' },
});

export default ProductCard;