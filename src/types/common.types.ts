/**
 * Tipos comunes usados en toda la aplicación
 */

// ID único - usaremos UUIDs
export type ID = string;

// Timestamps
export type Timestamp = Date;

// Categorías de hábitos
export type HabitCategory =
  | 'health' // 🏃 Salud/Fitness
  | 'productivity' // 💼 Productividad
  | 'mindfulness' // 🧘 Mindfulness/Meditación
  | 'social' // 👥 Social
  | 'learning' // 📚 Aprendizaje
  | 'creativity'; // 🎨 Creatividad

// Frecuencias de hábitos
export type Frequency =
  | 'daily' // Todos los días
  | 'weekly' // Semanal
  | 'custom'; // Personalizado (días específicos)

// Días de la semana (para frecuencia custom)
export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

// Tema de la app
export type Theme = 'light' | 'dark' | 'system';

// Idiomas soportados
export type Language = 'en' | 'es';

// Tipo de vista
export type ViewMode = 'grid' | 'list';

// Orden de hábitos
export type SortOrder = 'asc' | 'desc';

export type SortBy =
  | 'createdAt'
  | 'title'
  | 'streak'
  | 'category'
  | 'lastCompleted';

// Rango de fechas para analytics
export interface DateRange {
  start: Date;
  end: Date;
}

// Paginación
export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
}

// Respuesta genérica de API
export interface ApiResponse<T> {
  data: T;
  error?: string;
  success: boolean;
}

// Estado de carga
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';
