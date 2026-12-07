import { create } from 'zustand';

interface AuthState {
  login: string;
  password: string;
  remember: boolean;
  error: string;
  success: string;
  loading: boolean;
  setLogin: (v: string) => void;
  setPassword: (v: string) => void;
  setRemember: (v: boolean) => void;
  submit: () => Promise<void>;
  restore: () => void;
}

const HARDCODED = { login: 'admin', password: 'password123' };

export const useAuthStore = create<AuthState>((set, get) => ({
  login: '',
  password: '',
  remember: false,
  error: '',
  success: '',
  loading: false,

  setLogin: (v) => set({ login: v }),
  setPassword: (v) => set({ password: v }),
  setRemember: (v) => set({ remember: v }),

  submit: async () => {
    const { login, password, remember } = get();
    if (login.length < 3) return set({ error: 'Логин должен быть не менее 3 символов' });
    if (password.length < 8) return set({ error: 'Пароль должен быть не менее 8 символов' });

    set({ loading: true, error: '', success: '' });
    await new Promise((r) => setTimeout(r, 800));

    if (login === HARDCODED.login && password === HARDCODED.password) {
      if (remember) localStorage.setItem('savedLogin', login);
      else localStorage.removeItem('savedLogin');
      set({ loading: false, success: 'Успешный вход!' });
    } else {
      set({ loading: false, error: 'Неверный логин или пароль' });
    }
  },

  restore: () => {
    const saved = localStorage.getItem('savedLogin');
    if (saved) set({ login: saved, remember: true });
  }
}));
