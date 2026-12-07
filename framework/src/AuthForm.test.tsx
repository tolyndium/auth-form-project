import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AuthForm } from './components/AuthForm';
import { useAuthStore } from './store';

describe('AuthForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    // Сбрасываем состояние Zustand перед каждым тестом
    useAuthStore.setState({
      login: '',
      password: '',
      remember: false,
      error: '',
      success: '',
      loading: false,
    });
  });

  it('показывает ошибку при коротком логине', async () => {
    render(<AuthForm />);
    await userEvent.type(screen.getByLabelText('Логин'), 'ab');
    await userEvent.type(screen.getByLabelText('Пароль'), 'password123');
    await userEvent.click(screen.getByRole('button', { name: /войти/i }));
    expect(await screen.findByText(/не менее 3 символов/i)).toBeInTheDocument();
  });

  it('успешный вход с правильными данными', async () => {
    render(<AuthForm />);
    await userEvent.type(screen.getByLabelText('Логин'), 'admin');
    await userEvent.type(screen.getByLabelText('Пароль'), 'password123');
    await userEvent.click(screen.getByRole('button', { name: /войти/i }));
    expect(await screen.findByText(/успешный вход/i)).toBeInTheDocument();
  });
});
