import type { Lesson } from "@/types";

export const lessons: Lesson[] = [
  {
    id: "lesson-1",
    title: "Greetings & Hello",
    type: "vocabulary",
    xpReward: 10,
    isLocked: false,
    vocabulary: [
      {
        word: "Hola",
        translation: "Hello",
        emoji: "👋",
        pronunciation: "OH-lah",
      },
      {
        word: "Buenos días",
        translation: "Good morning",
        emoji: "🌅",
        pronunciation: "BWEH-nos DEE-as",
      },
      {
        word: "Gracias",
        translation: "Thank you",
        emoji: "🙏",
        pronunciation: "GRAH-see-as",
      },
      {
        word: "Por favor",
        translation: "Please",
        emoji: "😊",
        pronunciation: "por fah-VOR",
      },
      {
        word: "Adiós",
        translation: "Goodbye",
        emoji: "👋",
        pronunciation: "ah-dee-OS",
      },
    ],
  },
  {
    id: "lesson-2",
    title: "Numbers 1–5",
    type: "vocabulary",
    xpReward: 10,
    isLocked: false,
    vocabulary: [
      { word: "Uno", translation: "One", emoji: "1️⃣", pronunciation: "OO-no" },
      { word: "Dos", translation: "Two", emoji: "2️⃣", pronunciation: "dohs" },
      {
        word: "Tres",
        translation: "Three",
        emoji: "3️⃣",
        pronunciation: "trehs",
      },
      {
        word: "Cuatro",
        translation: "Four",
        emoji: "4️⃣",
        pronunciation: "KWAH-tro",
      },
      {
        word: "Cinco",
        translation: "Five",
        emoji: "5️⃣",
        pronunciation: "SEEN-ko",
      },
    ],
  },
  {
    id: "lesson-3",
    title: "Common Phrases",
    type: "quiz",
    xpReward: 15,
    isLocked: false,
    questions: [
      {
        question: "How do you say 'Hello' in Spanish?",
        options: ["Adiós", "Hola", "Gracias", "Por favor"],
        correctIndex: 1,
      },
      {
        question: "What does 'Gracias' mean?",
        options: ["Please", "Goodbye", "Thank you", "Good morning"],
        correctIndex: 2,
      },
      {
        question: "How do you say 'Goodbye' in Spanish?",
        options: ["Hola", "Buenos días", "Por favor", "Adiós"],
        correctIndex: 3,
      },
      {
        question: "What does 'Uno' mean?",
        options: ["Two", "Three", "One", "Four"],
        correctIndex: 2,
      },
    ],
  },
  {
    id: "lesson-4",
    title: "Colors",
    type: "vocabulary",
    xpReward: 10,
    isLocked: true,
    vocabulary: [
      {
        word: "Rojo",
        translation: "Red",
        emoji: "🔴",
        pronunciation: "ROH-ho",
      },
      {
        word: "Azul",
        translation: "Blue",
        emoji: "🔵",
        pronunciation: "ah-SOOL",
      },
      {
        word: "Verde",
        translation: "Green",
        emoji: "🟢",
        pronunciation: "VER-deh",
      },
      {
        word: "Amarillo",
        translation: "Yellow",
        emoji: "🟡",
        pronunciation: "ah-mah-REE-yo",
      },
      {
        word: "Negro",
        translation: "Black",
        emoji: "⚫",
        pronunciation: "NEH-gro",
      },
    ],
  },
  {
    id: "lesson-5",
    title: "Listen & Repeat",
    type: "audio",
    xpReward: 20,
    isLocked: true,
    vocabulary: [
      {
        word: "Hola",
        translation: "Hello",
        emoji: "👋",
        pronunciation: "OH-lah",
      },
      {
        word: "Gracias",
        translation: "Thank you",
        emoji: "🙏",
        pronunciation: "GRAH-see-as",
      },
      {
        word: "Buenos días",
        translation: "Good morning",
        emoji: "🌅",
        pronunciation: "BWEH-nos DEE-as",
      },
      {
        word: "Adiós",
        translation: "Goodbye",
        emoji: "👋",
        pronunciation: "ah-dee-OS",
      },
    ],
  },
  {
    id: "lesson-6",
    title: "Chat with Tutor",
    type: "chat",
    xpReward: 25,
    isLocked: true, // unlock for testing
  },
  {
    id: "lesson-7",
    title: "Days & Months",
    type: "vocabulary",
    xpReward: 10,
    isLocked: true,
    vocabulary: [
      {
        word: "Lunes",
        translation: "Monday",
        emoji: "📅",
        pronunciation: "LOO-nes",
      },
      {
        word: "Martes",
        translation: "Tuesday",
        emoji: "📅",
        pronunciation: "MAR-tes",
      },
      {
        word: "Miércoles",
        translation: "Wednesday",
        emoji: "📅",
        pronunciation: "mee-ER-ko-les",
      },
      {
        word: "Jueves",
        translation: "Thursday",
        emoji: "📅",
        pronunciation: "HWEH-ves",
      },
      {
        word: "Viernes",
        translation: "Friday",
        emoji: "📅",
        pronunciation: "vee-ER-nes",
      },
    ],
  },
  {
    id: "lesson-8",
    title: "AI Video Lesson",
    type: "video",
    xpReward: 30,
    isLocked: true, // unlock for testing
  },
];
