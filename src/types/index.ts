/**
 * Central de tipos de MindfulHabits
 *
 * Importa desde aquí en lugar de archivos individuales:
 * import { Habit, User } from '@/types'
 */

// Common types
export type {
  ID,
  Timestamp,
  HabitCategory,
  Frequency,
  DayOfWeek,
  Theme,
  Language,
  ViewMode,
  SortOrder,
  SortBy,
  DateRange,
  Pagination,
  ApiResponse,
  LoadingState,
} from '@/types/common.types';

// Habit types
export type {
  Habit,
  CreateHabitInput,
  UpdateHabitInput,
  Completion,
  CreateCompletionInput,
  HabitFilters,
  HabitStats,
  HabitSummary,
} from '@/types/habit.types';

// User types
export type {
  User,
  UserPreferences,
  NotificationPreferences,
  HabitDefaults,
  UserStats,
  CreateUserInput,
  UpdateUserInput,
  UpdatePreferencesInput,
} from '@/types/user.types';

// Achievement types
export type {
  AchievementType,
  AchievementTier,
  Achievement,
  UserAchievement,
  AchievementDefinition,
  AchievementCheckData,
} from '@/types/achievement.types';
