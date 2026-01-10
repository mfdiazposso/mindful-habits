import type {
  ID,
  Timestamp,
  Theme,
  Language,
  ViewMode,
  SortBy,
  SortOrder,
} from '@/types/common.types';

/**
 * Usuario de la aplicación
 */
export interface User {
  id: ID;

  // Información personal
  name: string;
  email?: string;
  avatar?: string; // URL o base64

  // Metadata
  createdAt: Timestamp;
  updatedAt?: Timestamp;
  lastLoginAt?: Timestamp;

  // Preferencias
  preferences: UserPreferences;

  // Estadísticas
  stats: UserStats;
}

/**
 * Preferencias del usuario
 */
export interface UserPreferences {
  // Aparencia
  theme: Theme; // light, dark, system
  language: Language; // en, es

  // Vista
  defaultView: ViewMode; // grid o list
  sortBy: SortBy; // Cómo ordenar hábitos
  sortOrder: SortOrder; // asc o desc

  // Notificaciones
  notifications: NotificationPreferences;

  // Hábitos
  habitDefaults: HabitDefaults;

  // Otros
  showCompletionAnimation: boolean;
  soundEnabled: boolean;
  weekStartsOn: 'monday' | 'sunday';
}

/**
 * Preferencias de notificaciones
 */
export interface NotificationPreferences {
  enabled: boolean;
  dailyReminder: boolean;
  dailyReminderTime?: string; // "09:00"
  achievementUnlocks: boolean;
  streakMilestones: boolean;
  motivationalMessages: boolean;
}

/**
 * Defaults para crear hábitos
 */
export interface HabitDefaults {
  defaultCategory: string;
  defaultColor: string;
  defaultIcon: string;
  defaultFrequency: string;
}

/**
 * Estadísticas del usuario
 */
export interface UserStats {
  totalHabits: number;
  activeHabits: number;
  archivedHabits: number;
  totalCompletions: number;
  currentStreaks: number; // Suma de todos los streaks
  longestStreak: number; // El streak más largo de cualquier hábito
  averageCompletionRate: number; // Promedio de todos los hábitos
  daysActive: number; // Días desde creación
  perfectDays: number; // Días donde completó TODOS los hábitos
}

/**
 * Input para crear usuario
 */
export type CreateUserInput = {
  name: string;
  email?: string;
  avatar?: string;
  preferences?: Partial<UserPreferences>;
};

/**
 * Input para actualizar usuario
 */
export type UpdateUserInput = {
  id: ID;
  name?: string;
  email?: string;
  avatar?: string;
  preferences?: Partial<UserPreferences>;
};

/**
 * Input para actualizar solo preferencias
 */
export type UpdatePreferencesInput = Partial<UserPreferences>;
