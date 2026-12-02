import { StreakDayRecord, UserStreakState } from "@/types/streak";

const SIM_OFFSET_KEY = "skillmeter_simulated_day_offset";
const STREAK_STORAGE_PREFIX = "skillmeter_streak_v1_";
export const STREAK_UPDATED_EVENT = "skillmeter-streak-updated";

interface StoredStreakData {
  completedDates: string[];
  longestStreak: number;
  history: StreakDayRecord[];
}

function formatLocalYMD(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDaysToYMD(ymd: string, deltaDays: number): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + deltaDays);
  return formatLocalYMD(dt);
}

function computeConsecutiveEndingAt(sortedUniqueDates: string[], anchorYmd: string): number {
  const dateSet = new Set(sortedUniqueDates);
  let streak = 0;
  let cursor = anchorYmd;
  while (dateSet.has(cursor)) {
    streak += 1;
    cursor = addDaysToYMD(cursor, -1);
  }
  return streak;
}

export class StreakService {
  /**
   * Returns simulated day offset (0 in normal real-time usage).
   */
  public static getSimulatedDayOffset(): number {
    if (typeof window === "undefined") return 0;
    try {
      const raw = localStorage.getItem(SIM_OFFSET_KEY);
      const parsed = raw ? parseInt(raw, 10) : 0;
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    } catch {
      return 0;
    }
  }

  /**
   * Returns effective current calendar date string (YYYY-MM-DD) including any QA simulation offset.
   */
  public static getEffectiveDateStr(): string {
    const now = new Date();
    const offset = this.getSimulatedDayOffset();
    if (offset > 0) {
      now.setDate(now.getDate() + offset);
    }
    return formatLocalYMD(now);
  }

  /**
   * Advances effective clock by +1 day for demonstrating/testing multi-day streak & question rotation.
   */
  public static advanceSimulatedDay(days: number = 1): string {
    if (typeof window === "undefined") return this.getEffectiveDateStr();
    const nextOffset = this.getSimulatedDayOffset() + days;
    localStorage.setItem(SIM_OFFSET_KEY, String(nextOffset));
    window.dispatchEvent(new Event(STREAK_UPDATED_EVENT));
    return this.getEffectiveDateStr();
  }

  /**
   * Resets effective clock back to actual today.
   */
  public static resetSimulatedDay(): string {
    if (typeof window === "undefined") return this.getEffectiveDateStr();
    localStorage.removeItem(SIM_OFFSET_KEY);
    window.dispatchEvent(new Event(STREAK_UPDATED_EVENT));
    return this.getEffectiveDateStr();
  }

  private static readStored(userId: string): StoredStreakData {
    if (typeof window === "undefined" || !userId) {
      return { completedDates: [], longestStreak: 0, history: [] };
    }
    try {
      const raw = localStorage.getItem(`${STREAK_STORAGE_PREFIX}${userId}`);
      if (!raw) {
        return { completedDates: [], longestStreak: 0, history: [] };
      }
      const parsed = JSON.parse(raw) as StoredStreakData;
      return {
        completedDates: Array.isArray(parsed.completedDates) ? parsed.completedDates : [],
        longestStreak: typeof parsed.longestStreak === "number" ? parsed.longestStreak : 0,
        history: Array.isArray(parsed.history) ? parsed.history : [],
      };
    } catch {
      return { completedDates: [], longestStreak: 0, history: [] };
    }
  }

  private static writeStored(userId: string, data: StoredStreakData): void {
    if (typeof window === "undefined" || !userId) return;
    try {
      localStorage.setItem(`${STREAK_STORAGE_PREFIX}${userId}`, JSON.stringify(data));
      window.dispatchEvent(new Event(STREAK_UPDATED_EVENT));
    } catch (e) {
      console.error("Failed to save streak state:", e);
    }
  }

  /**
   * Computes the current streak policy state for a specific user.
   * Each user has their own independent Day 1 -> Day 2 -> Day 3 progression.
   */
  public static getUserStreak(userId?: string): UserStreakState {
    const uid = userId || "guest";
    const stored = this.readStored(uid);
    const today = this.getEffectiveDateStr();
    const yesterday = addDaysToYMD(today, -1);

    // Only consider dates <= today (in case user previously simulated forward and reset back)
    const validDates = Array.from(
      new Set(stored.completedDates.filter((d) => d <= today))
    ).sort();

    const completedToday = validDates.includes(today);
    const completedDaysCount = validDates.length;
    const lastCompletedDate =
      validDates.length > 0 ? validDates[validDates.length - 1] : null;

    // Active concept day for THIS user:
    // - New user (0 completed days): Day 1
    // - Completed today (1 completed day, today is that day): still Day 1 today
    // - Logged in on another day (1 completed day previously, today not completed yet): Day 2!
    const activeConceptDay = completedToday
      ? Math.max(1, completedDaysCount)
      : completedDaysCount + 1;

    let currentStreak = 0;
    let streakBroken = false;

    if (completedToday) {
      currentStreak = computeConsecutiveEndingAt(validDates, today);
    } else if (lastCompletedDate === yesterday) {
      currentStreak = computeConsecutiveEndingAt(validDates, yesterday);
    } else if (lastCompletedDate !== null) {
      currentStreak = 0;
      streakBroken = true;
    }

    const longestStreak = Math.max(stored.longestStreak, currentStreak);

    return {
      userId: uid,
      currentStreak,
      longestStreak,
      completedDaysCount,
      activeConceptDay,
      completedToday,
      streakBroken,
      lastCompletedDate,
      completedDates: validDates,
      history: stored.history.filter((h) => h.date <= today),
    };
  }

  /**
   * Records a completed assessment under the Streak Policy for the user on the effective date.
   */
  public static recordTestCompletion(
    userId: string | undefined,
    record: Omit<StreakDayRecord, "date">
  ): UserStreakState {
    const uid = userId || "guest";
    const today = this.getEffectiveDateStr();
    const stored = this.readStored(uid);

    const validDates = new Set(stored.completedDates.filter((d) => d <= today));
    validDates.add(today);
    const sortedDates = Array.from(validDates).sort();

    const newStreak = computeConsecutiveEndingAt(sortedDates, today);
    const longestStreak = Math.max(stored.longestStreak, newStreak);

    const nextHistory: StreakDayRecord[] = [
      {
        ...record,
        date: today,
      },
      ...stored.history,
    ].slice(0, 100);

    this.writeStored(uid, {
      completedDates: sortedDates,
      longestStreak,
      history: nextHistory,
    });

    return this.getUserStreak(uid);
  }
}
