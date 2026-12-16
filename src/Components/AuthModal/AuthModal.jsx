import { useEffect, useState } from 'react';
import Modal from '../Modal/Modal';

export const inputClassName = 'w-full rounded border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-logo-orange focus:ring-1 focus:ring-logo-orange';

const AuthModal = ({ open, onClose, initialTab = 'login' }) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  const isRegistration = activeTab === 'register';

  useEffect(() => {
    if (open) setActiveTab(initialTab);
  }, [open, initialTab]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isRegistration ? 'Регистрация' : 'Вход'}
      size="sm"
      className="border-neutral-800 bg-[#141414]"
    >
      <div className="flex border-b border-neutral-800" role="tablist" aria-label="Авторизация">
        <button
          type="button"
          role="tab"
          id="auth-login-tab"
          aria-selected={!isRegistration}
          aria-controls="auth-panel"
          onClick={() => setActiveTab('login')}
          className={`flex-1 border-b-2 px-3 pb-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-orange ${!isRegistration ? 'border-logo-orange text-logo-orange' : 'border-transparent text-neutral-400 hover:text-white'}`}
        >
          Вход
        </button>
        <button
          type="button"
          role="tab"
          id="auth-register-tab"
          aria-selected={isRegistration}
          aria-controls="auth-panel"
          onClick={() => setActiveTab('register')}
          className={`flex-1 border-b-2 px-3 pb-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-orange ${isRegistration ? 'border-logo-orange text-logo-orange' : 'border-transparent text-neutral-400 hover:text-white'}`}
        >
          Регистрация
        </button>
      </div>

      <form id="auth-panel" role="tabpanel" aria-labelledby={isRegistration ? 'auth-register-tab' : 'auth-login-tab'} className="flex flex-col gap-4 pt-5" onSubmit={(event) => event.preventDefault()}>
        {isRegistration && (
          <label className="flex flex-col gap-2 text-sm text-neutral-300">
            Имя
            <input className={inputClassName} type="text" name="name" autoComplete="name" placeholder="Ваше имя" required />
          </label>
        )}
        <label className="flex flex-col gap-2 text-sm text-neutral-300">
          Электронная почта
          <input className={inputClassName} type="email" name="email" autoComplete="email" placeholder="name@example.com" required />
        </label>
        <label className="flex flex-col gap-2 text-sm text-neutral-300">
          Пароль
          <input className={inputClassName} type="password" name="password" autoComplete={isRegistration ? 'new-password' : 'current-password'} placeholder="Введите пароль" required />
        </label>
        {isRegistration && (
          <label className="flex flex-col gap-2 text-sm text-neutral-300">
            Повторите пароль
            <input className={inputClassName} type="password" name="passwordConfirm" autoComplete="new-password" placeholder="Повторите пароль" required />
          </label>
        )}
        <button
          type="submit"
          className="mt-2 rounded border border-logo-orange bg-logo-orange px-4 py-3 text-sm font-medium text-black transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-orange active:bg-amber-400"
        >
          {isRegistration ? 'Создать аккаунт' : 'Войти'}
        </button>
      </form>
    </Modal>
  );
};

export default AuthModal;
