// ─── SAT Domain Types ──────────────────────────────────────────────────────────

/** Per-category correct/total tallies stored inside SATStats. */
export interface CategoryStat {
  correct: number;
  total: number;
}

/**
 * Persistent stats object for the SAT module, stored in localStorage and
 * cloud-synced. Shape mirrors the initial value in SATContext `initStats()`.
 */
export interface SATStats {
  xp: number;
  totalAnswered: number;
  correctAnswers: number;
  /** Current streak in days. */
  streak: number;
  /** Value of `new Date().toDateString()` on the last active day. */
  lastDate: string;
  /** Array of question ids the user has answered incorrectly. */
  mistakes: string[];
  /** `toDateString()` of the last day the POTD was solved, or null. */
  lastDailySolve: string | null;
  streakFreezes: number;
  /** Theme ids that have been unlocked, e.g. `['default', 'dark']`. */
  unlockedThemes: string[];
  /** Key of the currently active theme, e.g. `'default'`. */
  currentTheme: string;
  /** Array of badge ids the user has earned. */
  badges: string[];
  categoryStats: {
    Algebra: CategoryStat;
    Geometry: CategoryStat;
    Statistics: CategoryStat;
    [category: string]: CategoryStat;
  };
  testHistory: SATTestRecord[];
}

/**
 * A single entry in `SATStats.testHistory`. Written at the end of every SAT
 * test session in `SATContext.handleFinishTest`.
 */
export interface SATTestRecord {
  /** ISO 8601 timestamp, e.g. `new Date().toISOString()`. */
  date: string;
  /** Module name, e.g. `'Algebra'`, `'Full SAT Simulation'`, `'Problem of the Day'`. */
  module: string;
  score: number;
  total: number;
  /** Rounded percentage, 0–100. */
  accuracy: number;
  categoryBreakdown: Record<string, CategoryStat>;
  /** Seconds spent on the test (elapsed time). */
  timeSpent: number;
  questionBankVersion: string;
}

// ─── Shared / Cross-Module Types ───────────────────────────────────────────────

/**
 * A generic test result summary. Use `SATTestRecord` for the richer SAT version.
 */
export interface TestResult {
  score: number;
  total: number;
  /** Percentage 0–100. */
  accuracy: number;
  /** ISO 8601 or Unix ms timestamp. */
  timestamp: string | number;
  /** Module name, e.g. `'Algebra'`. */
  module: string;
  /** Seconds elapsed. */
  duration: number;
}

/**
 * Lightweight user profile derived from Supabase auth + profile row.
 * Reflects the `user` memo in SATContext.
 */
export interface UserProfile {
  name: string;
  /** Display role, e.g. `'Student'`, `'Admin'`. */
  role: string;
  isAdmin: boolean;
}

// ─── Question Types ────────────────────────────────────────────────────────────

/** SAT question as stored in the question banks (SATQuestions.js). */
export interface SATQuestion {
  id: string;
  category: string;
  difficulty: 'Easy' | 'Normal' | 'Hard';
  type: 'multiple-choice' | 'free-response';
  question: string;
  /** Present only for `multiple-choice` questions. */
  options?: string[];
  correctAnswer: string;
  explanation: string;
  hint?: string;
}

// ─── Rate Limiter ──────────────────────────────────────────────────────────────

/**
 * Interface for the object returned by `createRateLimiter()` in
 * `src/utils/rateLimiter.js`.
 */
export interface RateLimiter {
  /** Returns `true` if the call is permitted, `false` if rate-limited. */
  allow(): boolean;
  /** Human-readable message explaining the current rate-limit state. */
  message(): string;
  /** Clears all recorded attempts and any active cooldown. */
  reset(): void;
}
