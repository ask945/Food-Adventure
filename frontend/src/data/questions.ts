export interface Option {
  label: string;
  value: number;
}

export interface Question {
  id: number;
  question: string;
  options: Option[];
}

export const questions: Question[] = [
  {
    id: 1,
    question: "Bisi Bele Bath from Karnataka is spicy, tangy, and loaded with lentils and rice. Do you see yourself enjoying it?",
    options: [
      { label: "No way, not my type of food", value: 1 },
      { label: "Maybe once if mild", value: 2 },
      { label: "Yes, I enjoy South Indian meals", value: 3 },
      { label: "Definitely, love bold flavors!", value: 4 },
    ],
  },
  {
    id: 2,
    question: "Street-style Gol Gappe (Pani Puri) from a crowded market—refreshing or too risky?",
    options: [
      { label: "Never", value: 1 },
      { label: "Only if hygienic", value: 2 },
      { label: "Yes, I’d try", value: 3 },
      { label: "Pani Puri is life!", value: 4 },
    ],
  },
  {
    id: 3,
    question: "Imagine starting the morning with idli, sambar, and coconut chutney. How does that sound?",
    options: [
      { label: "Not for me", value: 1 },
      { label: "Maybe once", value: 2 },
      { label: "Yes, a solid breakfast", value: 3 },
      { label: "Love traditional Tamil breakfast", value: 4 },
    ],
  },
  {
  id: 4,
  question: "Kashmiri Pulao—a mildly sweet, aromatic rice dish cooked with saffron, dry fruits, nuts, and sometimes fresh fruits. How do you feel about it?",
  options: [
    { label: "Don’t like sweet rice", value: 1 },
    { label: "Maybe once", value: 2 },
    { label: "Yes, I’d try", value: 3 },
    { label: "Love the sweet-savory flavors!", value: 4 },
  ],
},

  {
    id: 5,
    question: "Sweet or savory—Fafda and Jalebi together as a snack?",
    options: [
      { label: "No thanks", value: 1 },
      { label: "Maybe once", value: 2 },
      { label: "Yes, sounds good", value: 3 },
      { label: "Classic favorite combo", value: 4 },
    ],
  },
  {
    id: 6,
    question: "A traditional filter coffee, strong and frothy, arrives at your table. Do you drink it?",
    options: [
      { label: "No coffee for me", value: 1 },
      { label: "Occasionally", value: 2 },
      { label: "Yes, I like it", value: 3 },
      { label: "Can’t live without it", value: 4 },
    ],
  },
  {
    id: 7,
    question: "Bhakri with fiery Thecha (chili-garlic chutney) is served—spicy challenge or comfort food?",
    options: [
      { label: "Too much spice", value: 1 },
      { label: "Maybe once", value: 2 },
      { label: "Yes, I’d eat it", value: 3 },
      { label: "Love it the traditional way", value: 4 },
    ],
  },
  {
    id: 8,
    question: "Misal Pav — a spicy curry with sprouted lentils topped with farsan. How do you feel about it?",
    options: [
      { label: "No spicy food", value: 1 },
      { label: "Maybe one bite", value: 2 },
      { label: "Yes, sounds good", value: 3 },
      { label: "Absolutely love the heat", value: 4 },
    ],
  },
  {
    id: 9,
    question: "At a roadside dhaba with glowing reviews but no hygiene ratings—what do you do?",
    options: [
      { label: "Avoid completely", value: 1 },
      { label: "Only if trusted", value: 2 },
      { label: "Yes, I’d risk it", value: 3 },
      { label: "Dhaba food is the best!", value: 4 },
    ],
  },
  {
    id: 10,
    question: "The tangy punch of Andhra Pulihora (tamarind rice) is offered. What’s your take?",
    options: [
      { label: "No way", value: 1 },
      { label: "Maybe once", value: 2 },
      { label: "Yes, I’d try it", value: 3 },
      { label: "Love that tangy zest", value: 4 },
    ],
  },
  {
    id: 11,
    question: "Gujia during Holi—festival tradition or skip-worthy?",
    options: [
      { label: "No sweets", value: 1 },
      { label: "Maybe", value: 2 },
      { label: "Yes, I’d have some", value: 3 },
      { label: "Festival favorite", value: 4 },
    ],
  },
  {
    id: 12,
    question: "Sweet dumplings like Modak during Ganesh Chaturthi—tempting?",
    options: [
      { label: "No sweets", value: 1 },
      { label: "Maybe once", value: 2 },
      { label: "Yes, I like them", value: 3 },
      { label: "My favorite festive treat", value: 4 },
    ],
  },
  {
    id: 13,
    question: "A glass of thick Punjabi lassi topped with malai—is it your vibe?",
    options: [
      { label: "No dairy drinks", value: 1 },
      { label: "Maybe once", value: 2 },
      { label: "Yes, I’d drink it", value: 3 },
      { label: "Lassi is my go-to", value: 4 },
    ],
  },
  {
    id: 14,
    question: "A steaming bowl of rasam, tangy with tamarind and spices, comes your way. Do you enjoy it?",
    options: [
      { label: "Don’t like soupy dishes", value: 1 },
      { label: "Maybe if mild", value: 2 },
      { label: "Yes, I enjoy it", value: 3 },
      { label: "Love the tangy punch of rasam", value: 4 },
    ],
  },
  {
    id: 15,
    question: "Litti Chokha from Bihar—smoky, rustic, and hearty. What’s your response?",
    options: [
      { label: "Not my type", value: 1 },
      { label: "Maybe once", value: 2 },
      { label: "Yes, I’d eat it", value: 3 },
      { label: "One of my favorites", value: 4 },
    ],
  },
  {
    id: 16,
    question: "A fusion dessert like Gulab Jamun Cheesecake or Rasmalai Tiramisu appears at the table. What’s your call?",
    options: [
      { label: "No, only traditional", value: 1 },
      { label: "Maybe once", value: 2 },
      { label: "Sure, sounds interesting", value: 3 },
      { label: "Love fusion desserts", value: 4 },
    ],
  },
  {
    id: 17,
    question: "Food served at a langar or festival prasad, surrounded by strangers sharing the moment—what’s your comfort level?",
    options: [
      { label: "Uncomfortable", value: 1 },
      { label: "Only if clean", value: 2 },
      { label: "Yes, I’d enjoy it", value: 3 },
      { label: "Absolutely love the vibe", value: 4 },
    ],
  },
  {
    id: 18,
    question: "Chole Bhature from a Delhi street vendor—greasy indulgence or must-try?",
    options: [
      { label: "Not interested", value: 1 },
      { label: "Maybe once", value: 2 },
      { label: "Yes, I’d try it", value: 3 },
      { label: "A classic favorite", value: 4 },
    ],
  },
  {
    id: 19,
    question: "You land in Mumbai and spot a busy vada pav stall with a long line. Do you join?",
    options: [
      { label: "No way", value: 1 },
      { label: "Maybe, if it looks clean", value: 2 },
      { label: "Yes, I’d try", value: 3 },
      { label: "Definitely, Vada Pav is life", value: 4 },
    ],
  },
  {
    id: 20,
    question: "Finally, the foodie identity check: Rasgulla is famously claimed as a traditional sweet of which Indian state?",
    options: [
      { label: "Odisha", value: 4 },
      { label: "West Bengal", value: 2 },
    ],
  },
];
