import type { ID, Timestamp } from '@/types/common.types';

/**
 *  Tipos de logros
 */
export type AchievementType =
  | 'first_habit' // Primer hábito creado
  | 'streak_7' // 7 días de racha
  | 'streak_30' // 30 días de racha
  | 'streak_100' // 100 días de racha
  | 'perfect_week' // Semana perfecta
  | 'perfect_month' // Mes perfecto
  | 'early_bird' // Completar antes de 8am
  | 'night_owl' // Completar después de 10pm
  | 'completion_100' // 100 completaciones totales
  | 'completion_500' // 500 completaciones totales
  | 'habit_master' // 10 hábitos activos
  | 'consistency_king'; // 90%+ completion rate

/**
 * Niveles de logros
 */
export type AchievementTier = 'bronze' | 'silver' | 'gold' | 'platinum';

/**
 * Logro/Achievement
 */
export interface Achievement {
  id: ID;
  type: AchievementType;
  tier: AchievementTier;

  // Información
  title: string; // "Primera Racha"
  description: string; // "Completa 7 días seguidos"
  icon: string; // "🔥"
  color: string; // "#f59e0b"

  // Estado
  isUnlocked: boolean;
  unlockedAt?: Timestamp;
  progress: number; // 0-100
  target: number; // Objetivo (ej: 7 para streak_7)
  current: number; // Progreso actual
}

/**
 * Achievement desbloqueado por el usuario
 */
export interface UserAchievement {
  achievementId: ID;
  userId: ID;
  unlockedAt: Timestamp;
  notificationShown: boolean; // Si ya se mostró la notificación
}

/**
 * Datos para verificar achievements
 */
export interface AchievementCheckData {
  userId: string;
  totalHabits: number;
  totalCompletions: number;
  currentStreaks: number[];
  longestStreak: number;
  perfectDays: number;
  completionRate: number;
  recentCompletions: Array<{
    habitId: string;
    completedAt: Date;
  }>;
}

/**
 * Definición de achievement (template)
 */
export interface AchievementDefinition {
  type: AchievementType;
  tier: AchievementTier;
  title: string;
  description: string;
  icon: string;
  color: string;
  target: number;

  // Función para verificar si se desbloqueó
  checkUnlock?: (data: AchievementCheckData) => boolean; // ✅ Tipado correcto
}
