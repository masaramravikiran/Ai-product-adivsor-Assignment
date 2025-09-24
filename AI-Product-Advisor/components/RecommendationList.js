import React from 'react';
import { FlatList } from 'react-native';
import ProductCard from './ProductCard';

const RecommendationList = ({ recommendations }) => {
  return (
    <FlatList
      data={recommendations}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <ProductCard product={item} />}
    />
  );
};

export default RecommendationList;