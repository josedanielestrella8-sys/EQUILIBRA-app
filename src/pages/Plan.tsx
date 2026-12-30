import { useState } from 'react'
import type { Props } from '../app'
import type { Tipo } from '../lib/types'
import { delDia } from '../lib/analisis'
import { DIAS, corta, desdeIso, hoy, iso, sumar } from '../lib/fechas'
import { Boton, COLOR, Tarjeta } from '../components/ui'
import { Formulario } from '../components/Formulario'

export function Plan({ d, set }: Props) {
  const [semana, setSemana] = useState(0)
  const [edit, setEdit] = useState<string | null>(null)
  const dias = Array.from({ length: 7 }, (_, i) => iso(sumar(i + semana * 7)))
  const tipos: Tipo[] = ['clase', 'trabajo', 'personal', 'examen', 'entrega', 'tarea']
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Mi planificación</h1>
        <div className="flex gap-2"><Boton tipo="suave" onClick={() => setSemana(semana - 1)}>← Anterior</Boton><Boton tipo="suave" onClick={() => setSemana(0)}>Desde hoy</Boton><Boton tipo="suave" onClick={() => setSemana(semana + 1)}>Siguiente →</Boton></div>
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-7">
        {dias.map(f => (
          <div key={f} className={`rounded-2xl border bg-white p-2 ${f === hoy() ? 'border-sage-dark border-2' : 'border-line'}`}>
            <p className="font-display text-xs font-semibold">{DIAS[desdeIso(f).getDay()]}</p>
            <p className="mb-2 text-xs text-slate-500">{corta(f)}</p>
            <div className="space-y-1">{delDia(d, f).map(a => (
              <button key={a.id} onClick={() => setEdit(a.id)} title="Editar" className={`block w-full rounded-lg p-2 text-left text-xs ${COLOR[a.tipo]} ${a.hecho ? 'line-through opacity-60' : ''}`}>
                <b className="block">{a.inicio ? `${a.inicio}–${a.fin ?? ''}` : a.tipo}</b>{a.titulo}
              </button>
            ))}</div>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500">Toca una actividad para editarla o eliminarla.</p>
      <Tarjeta titulo={edit ? 'Editar actividad' : 'Registrar actividad'}>
        <Formulario key={edit ?? 'nuevo'} d={d} set={set} tipos={tipos} inicial={d.actividades.find(a => a.id === edit)} cerrar={() => setEdit(null)} />
      </Tarjeta>
      <Materias d={d} set={set} />
    </div>
  )
}
function Materias({ d, set }: Pick<Props, 'd' | 'set'>) {
  const [n, setN] = useState('')
  return (
    <Tarjeta titulo="Materias universitarias">
      <div className="mb-3 flex flex-wrap gap-2">{d.materias.map(m => (
        <span key={m} className="rounded-full bg-mist px-3 py-1 text-sm">{m} <button aria-label={`Eliminar ${m}`} className="ml-1 text-slate-400" onClick={() => set(x => ({ ...x, materias: x.materias.filter(y => y !== m) }))}>✕</button></span>
      ))}</div>
      <form className="flex gap-2" onSubmit={e => { e.preventDefault(); const v = n.trim(); if (v && !d.materias.includes(v)) set(x => ({ ...x, materias: [...x.materias, v] })); setN('') }}>
        <input value={n} onChange={e => setN(e.target.value)} placeholder="Nueva materia" aria-label="Nueva materia" /><Boton submit>Agregar</Boton>
      </form>
    </Tarjeta>
  )
}
