// Client-side service that calls the server-side API route
export const getGameRecommendations = async (preferences: string): Promise<Array<{ title: string; reason: string }>> => {
  try {
    const response = await fetch('/api/recommendations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ preferences }),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch recommendations');
    }

    const data = await response.json();
    return data.recommendations || [];
  } catch (error) {
    console.error("Recommendation Error:", error);
    return [];
  }
};
