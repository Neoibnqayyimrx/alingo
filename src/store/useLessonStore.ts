import type { Lesson } from "@/types";
import { create } from "zustand";

type LessonState = {
  currentLesson: Lesson | null;
  currentStep: number;

  startLesson: (lesson: Lesson) => void;
  nextStep: () => void;
  resetLesson: () => void;
};

export const useLessonStore = create<LessonState>()((set) => ({
  currentLesson: null,
  currentStep: 0,

  startLesson: (lesson) => set({ currentLesson: lesson, currentStep: 0 }),
  nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),
  resetLesson: () => set({ currentLesson: null, currentStep: 0 }),
}));
