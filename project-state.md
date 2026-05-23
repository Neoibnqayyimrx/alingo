## Project: Alingo — Duolingo-inspired AI Language Learning App (Expo)

### Tech Stack

- Expo 55 + React Native 0.83 + TypeScript
- Expo Router (src/app as root)
- NativeWind v5 (global.css at src/global.css)
- metro.config.js → withNativewind(config, { input: "./src/global.css" })
- Zustand + AsyncStorage
- Clerk (email + Google SSO)
- Stream Chat v9 + Stream Video (placeholders — needs EAS build)
- Anthropic Claude API (needs credits)

### Folder Structure

src/
app/
(auth)/ → onboarding, language-select, sign-in, sign-up
(tabs)/ → index, practice, leaderboard, profile
lesson/ → \_layout.tsx, [id].tsx, chat.tsx, video.tsx
api/ → stream-token+api.ts, video-token+api.ts, chat+api.ts
\_layout.tsx → ClerkProvider + auth guard + hydration check
components/ → LanguageCard, XPBar, LessonCard
constants/ → colors.ts, typography.ts, images.ts, index.ts
data/ → languages.ts, lessons.ts
hooks/ → useStreamChat.ts, useStreamVideo.ts
lib/ → tokenCache.ts, stream.ts
store/ → useUserStore, useLanguageStore, useLessonStore
types/ → index.ts
assets/
images/ → icon.png, splash-icon.png, android-icon-foreground.png

### Coding Rules

1. NativeWind className first always
2. StyleSheet only for: SafeAreaView, KeyboardAvoidingView,
   ScrollView contentContainerStyle, TextInput, Animated.View,
   dynamic/runtime values, platform-specific, Pressable states
3. Images via src/constants/images.ts only
4. Colors via src/constants/colors.ts only
5. Zustand for global state, useState for ephemeral UI
6. No secrets in frontend
7. No database — hardcoded JSON/TS + AsyncStorage
8. No new libraries without asking

### What is already built

#### Phase 1 ✅

- Folder structure, NativeWind v5, Clerk auth (email + Google)
- Expo Router + 4 tabs (Learn, Practice, Ranks, Profile)
- Zustand stores (useUserStore, useLanguageStore, useLessonStore)
- constants/colors.ts, typography.ts, images.ts

#### Phase 2 ✅

- 3-slide onboarding with emoji mascot + dots
- Language selection screen + LanguageCard component
- 12 languages in data/languages.ts
- Full auth flow with AsyncStorage onboarding flag

#### Phase 3 ✅

- Home tab header (greeting, language badge, streak, XP bar)
- XPBar component (level + progress)
- Zigzag lesson map with LessonCard component
- data/lessons.ts (8 lessons)
- Lesson completion + XP wired to Zustand

#### Phase 4 ✅

- Vocabulary lesson (flip cards)
- Quiz lesson (multiple choice with feedback)
- Audio lesson (simulated)
- Lesson complete screen with XP reward
- Progress bar + step counter

#### Phase 5 ✅

- Custom chat UI built
- Stream token API route working
- AI chat API route built (needs Anthropic credits)
- Chat lesson wired into lesson map

#### Phase 6 ✅

- Video lesson screen built (simulated — needs EAS build for WebRTC)
- Video token API route built
- Video lesson wired into lesson map
- Stream placeholders stable — app loads fast

### Known Issues (fix in Phase 8)

- Google SSO needs expo-auth-session redirectUrl
- expo-av needs EAS dev build for real audio
- Stream Chat + Video need EAS dev build for native modules
- Anthropic API needs credits for AI responses

### Current Phase

Phase 7 — Profile & Gamification

### Features to build in Phase 7

1. Profile tab (Clerk user info + avatar)
2. XP history + level system
3. Streak tracking (local)
4. Achievements / badges UI

### What I need

Start with Phase 7, Feature 1 — Profile tab with
Clerk user info and avatar.

Files that will change:

- src/app/(tabs)/profile.tsx
- src/components/ (new components if needed)

Before coding confirm files and ask if anything is unclear.

## Project: Alingo — Duolingo-inspired AI Language Learning App (Expo)

### Current Phase

Phase 8 — Polish & Ship

### Features to build in Phase 8

1. Animations (React Native Reanimated)
2. Empty states + error states
3. Loading skeletons
4. EAS build + deployment

### Known Issues to fix in Phase 8

- Google SSO redirectUrl setup
- expo-av real audio playback (needs EAS dev build)
- Stream Chat + Video native modules (needs EAS dev build)
- Anthropic API credits for AI responses
- Hardcoded IP addresses in fetch calls
  (192.168.x.x:8081 — replace with real API URL)

### What I need

Start with Phase 8, Feature 1 — Animations
using React Native Reanimated.
