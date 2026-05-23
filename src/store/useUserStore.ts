import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type UserState = {
  xp: number;
  streak: number;
  completedLessons: string[];
  lastActiveDate: string | null;

  addXP: (amount: number) => void;
  completeLesson: (lessonId: string) => void;
  checkAndUpdateStreak: () => void;
  reset: () => void;
};

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      xp: 0,
      streak: 0,
      completedLessons: [],
      lastActiveDate: null,

      addXP: (amount) => set((state) => ({ xp: state.xp + amount })),

      completeLesson: (lessonId) =>
        set((state) => ({
          completedLessons: state.completedLessons.includes(lessonId)
            ? state.completedLessons
            : [...state.completedLessons, lessonId],
        })),

      checkAndUpdateStreak: () => {
        const today = new Date().toDateString();
        const { lastActiveDate, streak } = get();

        if (lastActiveDate === today) return;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const wasYesterday = lastActiveDate === yesterday.toDateString();

        set({
          streak: wasYesterday ? streak + 1 : 1,
          lastActiveDate: today,
        });
      },

      reset: () =>
        set({
          xp: 0,
          streak: 0,
          completedLessons: [],
          lastActiveDate: null,
        }),
    }),
    {
      name: "user-store",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

// Helper to compute level from XP
export function getLevelFromXP(xp: number) {
  const level = Math.floor(xp / 100) + 1;
  const currentLevelXP = (level - 1) * 100;
  const nextLevelXP = level * 100;
  const progress = (xp - currentLevelXP) / (nextLevelXP - currentLevelXP);
  return { level, currentLevelXP, nextLevelXP, progress };
}
