import React, { useState } from 'react';
import { SafeAreaView, TextInput, Button, Text, StyleSheet, ScrollView } from 'react-native';
import { PRODUCT_CATALOG } from './data/PRODUCT_CATALOG';
import { getAIRecommendations } from './utils/aiHelper';
import RecommendationList from './components/RecommendationList';

export default function App() {
  const [query, setQuery] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    const aiResponse = await getAIRecommendations(query, PRODUCT_CATALOG);

    const parsedResponse = PRODUCT_CATALOG.map(product => ({
      ...product,
      reason: `Recommended because it matches query: ${query}`
    }));

    setRecommendations(parsedResponse);
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>AI Product Advisor</Text>
      <TextInput
        style={styles.input}
        placeholder="Describe what you need..."
        value={query}
        onChangeText={setQuery}
      />
      <Button title={loading ? "Loading..." : "Get Recommendations"} onPress={handleSubmit} />
      <ScrollView style={{ marginTop: 20 }}>
        <RecommendationList recommendations={recommendations} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
});