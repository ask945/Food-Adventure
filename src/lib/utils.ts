export const getAdventurerMessage = (score: number): string => {
  if (score >= 61) {
    return "🌟 Ultimate Food Adventurer! You're ready for any culinary challenge!";
  }
  if (score >= 41) {
    return "🍽️ Seasoned Food Explorer! You have great taste in adventures!";
  }
  if (score >= 21) {
    return "🥘 Curious Foodie! You're open to new experiences!";
  }
  return "🍞 Cautious Eater! Nothing wrong with knowing what you like!";
};