import { useEffect } from 'react'
import { Link } from 'react-router-dom'

// TODO: reemplazar por GET /api/mis-inscripciones cuando exista el backend.
const inscripciones = [
  {
    codigo: 'INS-0042',
    titulo: 'Semana de la Ingeniería',
    fechaISO: '2026-11-14T18:00:00-05:00',
    fechaTexto: '14 nov 2026 · 18:00',
    lugar: 'Auditorio Central',
  },
  {
    codigo: 'INS-0087',
    titulo: 'Taller de Diseño UX',
    fechaISO: '2026-11-21T10:00:00-05:00',
    fechaTexto: '21 nov 2026 · 10:00',
    lugar: 'Laboratorio B-204',
  },
  {
    codigo: 'INS-0113',
    titulo: 'Hackathon UTEC 2026',
    fechaISO: '2026-12-05T09:00:00-05:00',
    fechaTexto: '05 dic 2026 · 09:00',
    lugar: 'Campus Norte',
  },
]

export default function MisInscripciones() {
  useEffect(() => {
    document.title = 'Mis inscripciones | Eventos UTEC'
  }, [])

  const handleCancelar = () => {
    // TODO: conectar con DELETE /api/eventos/:id/inscripcion cuando exista el backend
  }

  return (
    <main className="inscripciones-page">
      <section className="glass-card inscripciones-panel">
        <h1 className="glass-card__title">Mis inscripciones</h1>
        <p className="registro-intro">
          Tus lugares confirmados. Si cancelas, el cupo se libera.
        </p>
        {inscripciones.length > 0 ? (
          <ul className="inscripciones-lista" role="list">
            {inscripciones.map((inscripcion) => (
              <li className="inscripcion" key={inscripcion.codigo}>
                <div className="inscripcion__detalle">
                  <span className="inscripcion__codigo">{inscripcion.codigo}</span>
                  <h2 className="inscripcion__titulo">{inscripcion.titulo}</h2>
                  <p className="inscripcion__meta">
                    <time dateTime={inscripcion.fechaISO}>{inscripcion.fechaTexto}</time>
                    <span aria-hidden="true"> · </span>
                    {inscripcion.lugar}
                  </p>
                </div>
                <div className="inscripcion__acciones">
                  <p className="estado-chip">Cupo confirmado</p>
                  <button
                    className="cancelar-inscripcion"
                    type="button"
                    aria-label={`Cancelar inscripción de ${inscripcion.titulo}`}
                    onClick={handleCancelar}
                  >
                    Cancelar inscripción
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="inscripciones-vacio">
            Aún no tienes inscripciones.{' '}
            <Link to="/eventos">Explora los eventos disponibles</Link>
          </p>
        )}
      </section>
    </main>
  )
}
