export default function LoginPage() {
  // Единая система авторизации (ЕСА): редирект на OAuth-модуль бэкенда.
  // После подтверждения ЕСА бэкенд вернёт на /?esa_token=<jwt>, где App
  // подхватит сессию (см. api/studio.ts :: consumeEsaTokenFromUrl).
  const loginWithEsa = () => {
    window.location.href = '/api/auth/oauth';
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">🎬</div>
        <h1>Видеостудия</h1>
        <p className="login-sub">
          Военно-медицинская академия<br />
          Запись в лабораторию видеолекций
        </p>

        <button className="btn-submit btn-esa" onClick={loginWithEsa}>
          Войти через ЕСА
        </button>

        <p className="login-hint">
          Вход выполняется через Единую систему авторизации (ЕСА).
          Подразделение и роль определяются по вашему аккаунту ЕСА.
        </p>
      </div>
    </div>
  );
}
