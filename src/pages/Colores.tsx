import { Tarjeta } from '../components/ui'
export const TEMAS = [
  { id: 'original', nombre: 'Original', muestra: ['#142a4a', '#7fbf9b', '#f3f5f8'] },
  { id: 'durazno', nombre: 'Durazno', muestra: ['#6b3a2a', '#ffbe9d', '#ffe8dc'] },
  { id: 'rosa', nombre: 'Rosa', muestra: ['#6a2c4a', '#f7aecb', '#fde5ee'] },
  { id: 'lavanda', nombre: 'Lavanda', muestra: ['#3f3566', '#c5b6f0', '#eee9fc'] },
  { id: 'menta', nombre: 'Menta', muestra: ['#174a45', '#9fe0cc', '#def5ee'] },
  { id: 'cielo', nombre: 'Cielo', muestra: ['#1f4568', '#a9d4f5', '#e2f1fc'] },
]
export function Colores({ tema, elegir }: { tema: string; elegir: (t: string) => void }) {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Colores</h1>
      <Tarjeta titulo="Elige la paleta que te resulte más cómoda">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{TEMAS.map(t => (
          <button key={t.id} onClick={() => elegir(t.id)} aria-pressed={tema === t.id} className={`rounded-2xl border-2 p-3 text-left ${tema === t.id ? 'border-sage-dark bg-sage-light' : 'border-line'}`}>
            <span className="mb-2 flex gap-1">{t.muestra.map(c => <span key={c} className="h-8 flex-1 rounded-lg border border-black/5" style={{ background: c }} />)}</span>
            <span className="text-sm font-semibold">{t.nombre}{tema === t.id && ' ✓'}</span>
          </button>
        ))}</div>
      </Tarjeta>
    </div>
  )
}
