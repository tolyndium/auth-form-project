import { describe, it, expect } from 'vitest';

const validateLogin = (v: string): string => {
  if (!v.trim()) return 'Введите логин';
  if (v.length < 3) return 'Логин должен быть не менее 3 символов';
  return '';
};
const validatePassword = (v: string): string => {
  if (!v) return 'Введите пароль';
  if (v.length < 8) return 'Пароль должен быть не менее 8 символов';
  if (!/\d/.test(v) || !/[a-zA-Z]/.test(v)) return 'Пароль должен содержать буквы и цифры';
  return '';
};

describe('validateLogin', () => {
  it('пустой — ошибка', () => expect(validateLogin('')).not.toBe(''));
  it('короткий — ошибка', () => expect(validateLogin('ab')).not.toBe(''));
  it('корректный — ок', () => expect(validateLogin('admin')).toBe(''));
});
describe('validatePassword', () => {
  it('без цифр — ошибка', () => expect(validatePassword('onlyletters')).not.toBe(''));
  it('корректный — ок', () => expect(validatePassword('password123')).toBe(''));
});