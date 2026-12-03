import { Link } from 'react-router-dom'

export default function Login() {
  const handleSubmit = (event) => {
    event.preventDefault()
    // TODO: conectar con useAuth() cuando exista el backend
  }

  return (
    <main className="login-page">
      <section className="glass-card">
        <div className="glass-card__brand">
          <p className="glass-card__logo">UTEC · Eventos</p>
          <span className="glass-card__pass">Acceso único</span>
        </div>
        <h1 className="glass-card__title">Iniciar sesión</h1>

        <form className="login-form" onSubmit={handleSubmit} method="post">
          <div className="field">
            <label htmlFor="email">
              Correo <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="correo@ejemplo.com…"
              autoComplete="username"
              spellCheck="false"
              enterKeyHint="next"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="password">
              Contraseña <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <div className="password-wrap">
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Contraseña…"
                autoComplete="current-password"
                enterKeyHint="done"
                required
              />
              <span className="password-eye" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="2.5" />
                </svg>
              </span>
            </div>
          </div>

          <button className="login-submit" type="submit">
            Iniciar sesión
          </button>
        </form>

        <p className="signup-link">
          ¿Aún no tienes cuenta? <Link to="/register">Regístrate gratis</Link>
        </p>
      </section>
    </main>
  )
}
