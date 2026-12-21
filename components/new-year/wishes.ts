export const relationships = [
  { id: "love", name: "My Love", emoji: "❤️" },
  { id: "friend", name: "Friend", emoji: "🤝" },
  { id: "bestfriend", name: "Best Friend", emoji: "🫂" },
  { id: "family", name: "Family", emoji: "👨‍👩‍👧‍👦" },
  { id: "father", name: "Father", emoji: "👨" },
  { id: "mother", name: "Mother", emoji: "👩" },
  { id: "brother", name: "Brother", emoji: "👦" },
  { id: "sister", name: "Sister", emoji: "👧" },
  { id: "husband", name: "Husband", emoji: "💍" },
  { id: "wife", name: "Wife", emoji: "💖" },
  { id: "crush", name: "Crush", emoji: "🥰" },
  { id: "colleague", name: "Colleague", emoji: "💼" },
  { id: "teacher", name: "Teacher", emoji: "📚" },
  { id: "parents", name: "Parents", emoji: "🏡" },
  { id: "special", name: "Someone Special", emoji: "💝" },
] as const;

export type Relationship =
  (typeof relationships)[number]["id"];

export const wishes: Record<Relationship, string[]> = {
  love: [
    "If I could choose one thing to carry into every new year, it would always be you. Here's to another beautiful year of loving you and creating memories together.",

    "My favorite part of midnight is knowing that I get another year with you. May our love grow stronger with every sunrise.",

    "Among all the beautiful things this year could bring, nothing would make me happier than having you by my side.",
  ],

  friend: [
    "Here's to another year of laughter, spontaneous adventures and memories that make us smile for years to come.",

    "Thank you for making ordinary days extraordinary. May 2027 bring you everything you have been dreaming about.",
  ],

  bestfriend: [
    "Another year of terrible jokes, late-night conversations, ridiculous plans and being completely ourselves. Life is so much better with you in it.",

    "You know my stories, my secrets and my weirdest moments. Thank you for being my favorite partner in chaos.",
  ],

  family: [
    "May our home always be filled with laughter, our hearts with love and our lives with beautiful moments together.",

    "No matter how much life changes, having our family together will always be my greatest blessing.",
  ],

  father: [
    "Dad, your strength and sacrifices have shaped who I am today. May this new year bring you the happiness, peace and good health you deserve.",

    "Thank you for always believing in me. This year, I hope you find more time for yourself and everything you love.",
  ],

  mother: [
    "Mom, your love has always been my safest place. May this year return all the happiness and warmth you have given everyone around you.",

    "If I could give you one gift this year, it would be the chance to see how wonderful you are through my eyes.",
  ],

  brother: [
    "From childhood fights to unforgettable adventures, life would never be the same without you. May this year bring you happiness and success.",

    "Here's to another year of teasing each other, sharing memories and always having each other's backs.",
  ],

  sister: [
    "My childhood companion and my forever friend, I hope this year brings you countless reasons to smile.",

    "May your dreams grow bigger, your worries grow smaller and your happiness become endless.",
  ],

  husband: [
    "Every year with you is another beautiful chapter in our story. Thank you for being my partner, my comfort and my greatest adventure.",

    "I look forward to another year of building our dreams together and finding joy in the little moments.",
  ],

  wife: [
    "You make our ordinary days feel extraordinary. I am grateful for every moment we share and excited for another year together.",

    "Of all the wonderful things in my life, sharing it with you will always be my favorite.",
  ],

  crush: [
    "Someone has been making my days a little brighter lately, and that someone is you. I hope this year brings us a little closer.",

    "Maybe this is the year we turn a few shy smiles into beautiful memories. Wishing you a wonderful new year.",
  ],

  colleague: [
    "May this year bring exciting opportunities, meaningful achievements and plenty of reasons to celebrate your success.",

    "Wishing you professional growth, wonderful experiences and a healthy balance between work and happiness.",
  ],

  teacher: [
    "Thank you for your guidance, patience and inspiration. May this year bring you the same joy and encouragement you give to others.",

    "Your lessons have made a lasting difference in my life. Wishing you a wonderful and rewarding year ahead.",
  ],

  parents: [
    "Everything I am today begins with your love and sacrifices. May this year bring you both endless happiness, good health and peaceful days.",

    "My biggest wish this year is to see you both smiling, healthy and enjoying every beautiful moment together.",
  ],

  special: [
    "Some people make the world a little brighter simply by being in it. You are one of those people. May this year bring you everything your heart wishes for.",

    "May the next twelve months surprise you with beautiful opportunities, wonderful people and unforgettable memories.",
  ],
};

export const themes = {
  gold: {
    name: "Golden Midnight",
    background: "#0c1028",
    secondary: "#352350",
    text: "#fff5df",
    accent: "#f8d58a",
  },

  rose: {
    name: "Romantic Rose",
    background: "#3b1128",
    secondary: "#8a3155",
    text: "#fff1f4",
    accent: "#ffc6c9",
  },

  ivory: {
    name: "Elegant Ivory",
    background: "#fffaf0",
    secondary: "#f1dab1",
    text: "#54351e",
    accent: "#95612d",
  },

  emerald: {
    name: "Royal Emerald",
    background: "#052928",
    secondary: "#14584e",
    text: "#fff8e2",
    accent: "#f7d48a",
  },

  purple: {
    name: "Magical Purple",
    background: "#190d39",
    secondary: "#592c96",
    text: "#f8efff",
    accent: "#e0bbff",
  },

  blue: {
    name: "Winter Blue",
    background: "#081b3c",
    secondary: "#185480",
    text: "#effaff",
    accent: "#b7e7ff",
  },
};

export type Theme = keyof typeof themes;