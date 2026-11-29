import { Link } from 'react-router-dom'

export default function Login() {
  const handleSubmit = (event) => {
    event.preventDefault()
    // TODO: conectar con useAuth() cuando exista el backend
  }

  return (
    <main>
      <h1>¡Hola de nuevo!</h1>
      <p>Ingresa para ver tus eventos.</p>

      <form onSubmit={handleSubmit} method="post">
        <div>
          <label htmlFor="email">Correo</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            spellCheck="false"
            enterKeyHint="next"
            required
          />
        </div>

        <div>
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            enterKeyHint="done"
            required
          />
        </div>

        <button type="submit">Entrar</button>
      </form>

      <p>
        ¿Aún no tienes cuenta? <Link to="/register">Regístrate</Link>
      </p>
    </main>
  )
}
