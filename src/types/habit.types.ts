import type {
  ID,
  Timestamp,
  HabitCategory,
  Frequency,
  DayOfWeek,
} from '@/types/common.types';

/**
 * Hábito - La entidad principal
 *
 * Representa un hábito que el usuario quiere trackear
 * Ejemplo: "Hacer ejercicio 30min", "Leer antes de dormir"
 */
export interface Habit {
  id: ID;

  // Información básica
  title: string; // "Hacer Ejercicio"
  description?: string; // Descripción opcional

  // Clasificación
  category: HabitCategory; // health, productivity, etc.
  color: string; // Color hex: "#10b981"
  icon?: string; // Emoji o nombre de ícono: "🏃"

  // Frecuencia
  frequency: Frequency; // daily, weekly, custom
  customDays?: DayOfWeek[]; // Si es custom: ['monday', 'wednesday']

  //Metadata
  createdAt: Timestamp;
  updatedAt?: Timestamp;
  startDate: Timestamp; // Desde cuándo trackea

  // Estado
  isArchived: boolean; // Si está archivado
  streak: number; // Racha actual (calculado)
  longestStreak: number; // Mejor racha histórica

  // Estadísticas (calculadas)
  totalCompletions: number; //Total de veces completado
  completionRate?: number; // % de completación (0-100)
}

/**
 * Datos para CREAR un hábito nuevo
 * Omitimos campos que se generan automáticamente
 */
export type CreateHabitInput = Omit<
  Habit,
  | 'id'
  | 'createdAt'
  | 'streak'
  | 'longestStreak'
  | 'totalCompletions'
  | 'isArchived'
> & {
  // Hacemos algunos campos opcionales para el formulario
  updatedAt?: never; // No se puede setear al crear
  completionRate?: never; // Se calcula automáticamente
  startDate?: Timestamp; // Opcional, default = hoy
};

/**
 * Datos para ACTUALIZAR un hábito
 * Todos los campos opcionales excepto ID
 */
export type UpdateHabitInput = Partial<
  Omit<
    Habit,
    'id' | 'createdAt' | 'streak' | 'longestStreak' | 'totalCompletions'
  >
> & {
  id: ID; // ID es requerido para saber cuál actualizar
};

/**
 * Completación de hábito
 * Cuando el usuario marca un hábito como completado
 */
export interface Completion {
  id: ID;
  habitId: ID; // A qué hábito pertenece
  completedAt: Timestamp; // Cuándo se completó
  note?: string; // Nota opcional del usuario
  createdAt: Timestamp;
}

/**
 * Input para crear completación
 */
export type CreateCompletionInput = {
  habitId: ID;
  completedAt?: Timestamp; // Default = ahora
  note?: string;
};

/**
 * Filtros para buscar hábitos
 */
export interface HabitFilters {
  category?: HabitCategory;
  isAchieved?: boolean;
  search?: string; // Búsqueda pot título
  frequency?: Frequency;
}

/**
 * Estadísticas de un hábito
 */
export interface HabitStats {
  habitId: ID;
  currentStreak: number;
  longestStreak: number;
  totalCompletions: number;
  completionRate: number; // 0-100
  averageCompletionsPerWeek: number;
  lastCompletedAt?: Timestamp;
  bestDay?: DayOfWeek; // Día con más completaciones
  worstDay?: DayOfWeek;
}

/**
 * Vista resumida de hábito (para listas)
 * Solo la info esencial
 */
export interface HabitSummary {
  id: ID;
  title: string;
  category: HabitCategory;
  color: string;
  icon?: string;
  streak: number;
  isCompletedToday: boolean;
}
