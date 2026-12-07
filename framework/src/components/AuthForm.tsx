import { useEffect, useState } from 'react';
import { useAuthStore } from '../store';
import { Input } from './Input';
import { Button } from './Button';

export function AuthForm() {
  const {
    login, password, remember, loading, error, success,
    setLogin, setPassword, setRemember, submit, restore,
  } = useAuthStore();

  const [loginError, setLoginError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  useEffect(() => { restore(); }, [restore]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lErr = login.length < 3 ? 'Логин должен быть не менее 3 символов' : '';
    const pErr = password.length < 8 ? 'Пароль должен быть не менее 8 символов' : '';
    
    setLoginError(lErr);
    setPasswordError(pErr);
    
    if (!lErr && !pErr) void submit();
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <Input id="login" label="Логин" value={login} onChange={setLogin} error={loginError} autoComplete="username" />
      <Input id="password" label="Пароль" type="password" value={password} onChange={setPassword} error={passwordError} autoComplete="current-password" />

      <div className="checkbox-row">
        <input id="remember" type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
        <label htmlFor="remember">Сохранять сессию</label>
      </div>

      <Button type="submit" disabled={loading}>{loading ? 'Загрузка…' : 'Войти'}</Button>

      {error && <p className="msg msg--error" role="alert">{error}</p>}
      {success && <p className="msg msg--success" role="alert">{success}</p>}
    </form>
  );
}
