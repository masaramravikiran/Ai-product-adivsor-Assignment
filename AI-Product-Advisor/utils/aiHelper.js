export const getAIRecommendations = async (query, catalog) => {
  const prompt = `
  Recommend the best products from the following catalog for this user query: "${query}".
  Catalog:
  ${JSON.stringify(catalog)}
  Provide top 3 products and explain why each product is recommended.
  `;

  try {
    const response = await fetch("YOUR_AI_API_ENDPOINT", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_API_KEY",
      },
      body: JSON.stringify({ prompt }),
    });

    const data = await response.json();
    return data.choices[0].text;
  } catch (error) {
    console.error("AI API error:", error);
    return "Failed to get recommendations. Please try again.";
  }
};