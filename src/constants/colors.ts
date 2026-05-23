export const colors = {
  // Brand
  primary: "#58CC02",
  primaryDark: "#46A302",
  primaryLight: "#E8F9D9",

  // UI
  secondary: "#1CB0F6",
  secondaryLight: "#E5F6FE",
  accent: "#FF9600",
  accentLight: "#FFF3E0",
  danger: "#FF4B4B",
  dangerLight: "#FFE5E5",
  xpGold: "#FFD700",

  // Neutrals
  background: "#FFFFFF",
  surface: "#F7F7F7",
  border: "#E5E5E5",
  borderDark: "#CCCCCC",

  // Text
  textPrimary: "#3C3C3C",
  textSecondary: "#777777",
  textMuted: "#AFAFAF",
  textWhite: "#FFFFFF",

  // Tab bar
  tabActive: "#58CC02",
  tabInactive: "#AFAFAF",
} as const;

export type ColorKey = keyof typeof colors;
