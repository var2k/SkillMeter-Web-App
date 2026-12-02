export interface StreakDayRecord {
  date: string; // YYYY-MM-DD
  conceptDay: number;
  skillId: string;
  skillName: string;
  conceptTitle: string;
  scorePercentage: number;
  attemptId: string;
}

export interface UserStreakState {
  userId: string;
  currentStreak: number;
  longestStreak: number;
  completedDaysCount: number;
  activeConceptDay: number;
  completedToday: boolean;
  streakBroken: boolean;
  lastCompletedDate: string | null;
  completedDates: string[];
  history: StreakDayRecord[];
}

export interface DayConceptMetadata {
  day: number;
  title: string;
  description: string;
  focusTopics: string[];
}
