import { z } from 'zod';
import type {
  HabitCategory,
  Frequency,
  DayOfWeek,
  Theme,
  Language,
  ViewMode,
  SortBy,
  SortOrder,
} from '@/types';

/**
 * Schemas de validación con Zod
 *
 * Estos schemas validan datos en runtime (cuando el usuario ingresa datos)
 * TypeScript solo valida en compile-time
 */

// ============================================
// COMMON SCHEMAS
// ============================================

export const idSchema = z.string().uuid();

export const timestampSchema = z.coerce.date();

export const habitCategorySchema = z.enum([
  'health',
  'productivity',
  'mindfulness',
  'social',
  'learning',
  'creativity',
]) satisfies z.ZodType<HabitCategory>;

export const frequencySchema = z.enum([
  'daily',
  'weekly',
  'custom',
]) satisfies z.ZodType<Frequency>;

export const dayOfWeekSchema = z.enum([
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
]) satisfies z.ZodType<DayOfWeek>;

export const themeSchema = z.enum([
  'light',
  'dark',
  'system',
]) satisfies z.ZodType<Theme>;

export const languageSchema = z.enum([
  'en',
  'es',
]) satisfies z.ZodType<Language>;

// ============================================
// HABIT SCHEMAS
// ============================================

/**
 * Schema base de hábito (sin refine)
 * Se usa como base para crear y actualizar
 */
const baseHabitSchema = z.object({
  title: z
    .string()
    .min(1, 'El título es requerido')
    .max(100, 'El título no puede tener más de 100 caracteres')
    .trim(),

  description: z
    .string()
    .max(500, 'La descripción no puede tener más de 500 caracteres')
    .optional()
    .transform((val) => val?.trim()),

  category: habitCategorySchema,

  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'Color debe ser hexadecimal válido (#000000)'),

  icon: z.string().emoji().optional().or(z.string().max(10)),

  frequency: frequencySchema,

  customDays: z
    .array(dayOfWeekSchema)
    .min(1, 'Debes seleccionar al menos un día')
    .optional(),

  startDate: timestampSchema.optional(),
});

/**
 * Schema para CREAR un hábito
 * Valida el formulario de creación
 */
export const createHabitSchema = baseHabitSchema.refine(
  (data) => {
    // Si frequency es custom, customDays es requerido
    if (data.frequency === 'custom') {
      return data.customDays && data.customDays.length > 0;
    }
    return true;
  },
  {
    message: 'Debes seleccionar días cuando la frecuencia es personalizada',
    path: ['customDays'],
  }
);

/**
 * Schema para ACTUALIZAR un hábito
 * Todos los campos opcionales + ID requerido
 */
export const updateHabitSchema = baseHabitSchema
  .partial()
  .extend({
    id: idSchema,
  })
  .refine(
    (data) => {
      // Si frequency es custom Y está presente, customDays es requerido
      if (data.frequency === 'custom') {
        return !data.customDays || data.customDays.length > 0;
      }
      return true;
    },
    {
      message: 'Debes seleccionar días cuando la frecuencia es personalizada',
      path: ['customDays'],
    }
  );

/**
 * Schema para crear completación
 */
export const createCompletionSchema = z.object({
  habitId: idSchema,
  completedAt: timestampSchema.optional(),
  note: z
    .string()
    .max(500, 'La nota no puede tener más de 500 caracteres')
    .optional()
    .transform((val) => val?.trim()),
});

/**
 * Schema para filtros de hábitos
 */
export const habitFiltersSchema = z.object({
  category: habitCategorySchema.optional(),
  isArchived: z.boolean().optional(),
  search: z.string().trim().optional(),
  frequency: frequencySchema.optional(),
});

// ============================================
// USER SCHEMAS
// ============================================

/**
 * Schema base de usuario (sin refine)
 */
const baseUserSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre es requerido')
    .max(100, 'El nombre no puede tener más de 100 caracteres')
    .trim(),

  email: z.string().email('Email inválido').optional(),

  avatar: z
    .string()
    .url('Avatar debe ser una URL válida')
    .or(z.string().startsWith('data:image/')) // base64
    .optional(),
});

/**
 * Schema para CREAR usuario
 */
export const createUserSchema = baseUserSchema;

/**
 * Schema para ACTUALIZAR usuario
 */
export const updateUserSchema = baseUserSchema.partial().extend({
  id: idSchema,
});

/**
 * Schema para preferencias de usuario
 */
export const userPreferencesSchema = z.object({
  theme: themeSchema,
  language: languageSchema,
  defaultView: z.enum(['grid', 'list']) satisfies z.ZodType<ViewMode>,
  sortBy: z.enum([
    'createdAt',
    'title',
    'streak',
    'category',
    'lastCompleted',
  ]) satisfies z.ZodType<SortBy>,
  sortOrder: z.enum(['asc', 'desc']) satisfies z.ZodType<SortOrder>,

  notifications: z.object({
    enabled: z.boolean(),
    dailyReminder: z.boolean(),
    dailyReminderTime: z
      .string()
      .regex(
        /^([01]\d|2[0-3]):([0-5]\d)$/,
        'Formato debe ser HH:MM (ej: 09:00)'
      )
      .optional(),
    achievementUnlocks: z.boolean(),
    streakMilestones: z.boolean(),
    motivationalMessages: z.boolean(),
  }),

  habitDefaults: z.object({
    defaultCategory: z.string(),
    defaultColor: z.string(),
    defaultIcon: z.string(),
    defaultFrequency: z.string(),
  }),

  showCompletionAnimation: z.boolean(),
  soundEnabled: z.boolean(),
  weekStartsOn: z.enum(['monday', 'sunday']),
});

/**
 * Schema parcial para actualizar preferencias
 */
export const updatePreferencesSchema = userPreferencesSchema.partial();

// ============================================
// HELPERS
// ============================================

/**
 * Helper para validar datos y obtener errores tipados
 *
 * @example
 * const result = validateData(createHabitSchema, formData);
 * if (result.success) {
 *   console.log('Valid data:', result.data);
 * } else {
 *   console.error('Validation errors:', result.errors);
 * }
 */
export function validateData<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; errors: z.ZodError } {
  const result = schema.safeParse(data);

  if (result.success) {
    return { success: true, data: result.data };
  }

  return { success: false, errors: result.error };
}

/**
 * Helper para obtener mensajes de error amigables
 *
 * @example
 * if (!result.success) {
 *   const errors = getErrorMessages(result.errors);
 *   // { title: "El título es requerido", color: "Color inválido" }
 * }
 */
export function getErrorMessages(error: z.ZodError): Record<string, string> {
  return error.issues.reduce(
    (acc, issue) => {
      const path = issue.path.join('.');
      if (path) {
        acc[path] = issue.message;
      }
      return acc;
    },
    {} as Record<string, string>
  );
}

/**
 * Helper para obtener el primer error de un campo
 *
 * @example
 * if (!result.success) {
 *   const titleError = getFieldError(result.errors, 'title');
 * }
 */
export function getFieldError(
  error: z.ZodError,
  field: string
): string | undefined {
  const fieldError = error.issues.find(
    (issue) => issue.path.join('.') === field
  );
  return fieldError?.message;
}

/**
 * Helper para validar y retornar solo los datos o null
 *
 * @example
 * const validData = parseData(createHabitSchema, formData);
 * if (validData) {
 *   await createHabit(validData);
 * }
 */
export function parseData<T>(schema: z.ZodSchema<T>, data: unknown): T | null {
  const result = schema.safeParse(data);
  return result.success ? result.data : null;
}
