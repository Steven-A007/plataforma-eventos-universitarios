import { Link } from 'react-router-dom'

export default function Registro() {
  const handleSubmit = (event) => {
    event.preventDefault()
    // TODO: conectar con useAuth().register() cuando exista el backend
  }

  return (
    <main className="login-page">
      <section className="glass-card">
        <div className="glass-card__brand">
          <p className="glass-card__logo">UTEC · Eventos</p>
          <span className="glass-card__pass">Acceso único</span>
        </div>
        <h1 className="glass-card__title">Crear cuenta</h1>
        <p className="registro-intro">Regístrate para inscribirte en eventos.</p>

        <form className="login-form" onSubmit={handleSubmit} method="post">
          <div className="field">
            <label htmlFor="nombre">
              Nombre <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              placeholder="Tu nombre completo…"
              autoComplete="name"
              enterKeyHint="next"
              required
            />
          </div>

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
                autoComplete="new-password"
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
            Crear cuenta
          </button>
        </form>

        <p className="signup-link">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </section>
    </main>
  )
}
