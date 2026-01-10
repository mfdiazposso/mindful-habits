import { describe, it, expect } from 'vitest';
import {
  createHabitSchema,
  createCompletionSchema,
  createUserSchema,
  validateData,
  getErrorMessages,
} from '@/lib/validation/schemas';

describe('Validation Schemas', () => {
  describe('createHabitSchema', () => {
    it('valida un hábito válido', () => {
      const validHabit = {
        title: 'Hacer ejercicio',
        description: 'Ejercicio matutino de 30 minutos',
        category: 'health' as const,
        color: '#10b981',
        icon: '🏃',
        frequency: 'daily' as const,
      };

      const result = validateData(createHabitSchema, validHabit);

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.title).toBe('Hacer ejercicio');
      }
    });

    it('rechaza título vacío', () => {
      const invalidHabit = {
        title: '',
        category: 'health',
        color: '#10b981',
        frequency: 'daily',
      };

      const result = validateData(createHabitSchema, invalidHabit);

      expect(result.success).toBe(false);
      if (!result.success) {
        const errors = getErrorMessages(result.errors);
        expect(errors.title).toContain('requerido');
      }
    });

    it('rechaza título muy largo', () => {
      const invalidHabit = {
        title: 'a'.repeat(101),
        category: 'health',
        color: '#10b981',
        frequency: 'daily',
      };

      const result = validateData(createHabitSchema, invalidHabit);

      expect(result.success).toBe(false);
    });

    it('rechaza color inválido', () => {
      const invalidHabit = {
        title: 'Test',
        category: 'health',
        color: 'not-a-color',
        frequency: 'daily',
      };

      const result = validateData(createHabitSchema, invalidHabit);

      expect(result.success).toBe(false);
      if (!result.success) {
        const errors = getErrorMessages(result.errors);
        expect(errors.color).toContain('hexadecimal');
      }
    });

    it('requiere customDays cuando frequency es custom', () => {
      const invalidHabit = {
        title: 'Test',
        category: 'health',
        color: '#10b981',
        frequency: 'custom' as const,
      };

      const result = validateData(createHabitSchema, invalidHabit);

      expect(result.success).toBe(false);
    });

    it('acepta customDays cuando frequency es custom', () => {
      const validHabit = {
        title: 'Test',
        category: 'health' as const,
        color: '#10b981',
        frequency: 'custom' as const,
        customDays: ['monday', 'wednesday', 'friday'] as const,
      };

      const result = validateData(createHabitSchema, validHabit);

      expect(result.success).toBe(true);
    });
  });

  describe('createUserSchema', () => {
    it('valida un usuario válido', () => {
      const validUser = {
        name: 'Maria Fernanda',
        email: 'maria@example.com',
      };

      const result = validateData(createUserSchema, validUser);

      expect(result.success).toBe(true);
    });

    it('rechaza email inválido', () => {
      const invalidUser = {
        name: 'Test',
        email: 'not-an-email',
      };

      const result = validateData(createUserSchema, invalidUser);

      expect(result.success).toBe(false);
      if (!result.success) {
        const errors = getErrorMessages(result.errors);
        expect(errors.email).toContain('inválido');
      }
    });

    it('permite email opcional', () => {
      const validUser = {
        name: 'Test User',
      };

      const result = validateData(createUserSchema, validUser);

      expect(result.success).toBe(true);
    });
  });

  describe('createCompletionSchema', () => {
    it('valida completación básica', () => {
      const validCompletion = {
        habitId: crypto.randomUUID(),
      };

      const result = validateData(createCompletionSchema, validCompletion);

      expect(result.success).toBe(true);
    });

    it('valida completación con nota', () => {
      const validCompletion = {
        habitId: crypto.randomUUID(),
        note: 'Hice 45 minutos extra hoy',
      };

      const result = validateData(createCompletionSchema, validCompletion);

      expect(result.success).toBe(true);
    });

    it('rechaza nota muy larga', () => {
      const invalidCompletion = {
        habitId: crypto.randomUUID(),
        note: 'a'.repeat(501),
      };

      const result = validateData(createCompletionSchema, invalidCompletion);

      expect(result.success).toBe(false);
    });

    it('rechaza habitId inválido', () => {
      const invalidCompletion = {
        habitId: 'not-a-uuid',
      };

      const result = validateData(createCompletionSchema, invalidCompletion);

      expect(result.success).toBe(false);
    });
  });

  describe('getErrorMessages helper', () => {
    it('convierte ZodError a objeto de mensajes', () => {
      const invalidData = {
        title: '',
        color: 'invalid',
      };

      const result = validateData(createHabitSchema, invalidData);

      if (!result.success) {
        const errors = getErrorMessages(result.errors);

        expect(errors).toHaveProperty('title');
        expect(errors).toHaveProperty('color');
        expect(typeof errors.title).toBe('string');
      }
    });
  });
});
