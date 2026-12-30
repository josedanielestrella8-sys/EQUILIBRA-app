import { useState } from 'react'
import type { Props } from '../app'
import { prioridadDe } from '../lib/analisis'
import { corta, cuando } from '../lib/fechas'
import { Boton, Etiqueta, Tarjeta } from '../components/ui'
import { Formulario } from '../components/Formulario'

export function Pendientes({ d, set }: Props) {
  const [filtro, setFiltro] = useState<'pendientes' | 'hechas'>('pendientes')
  const [edit, setEdit] = useState<string | null>(null)
  const lista = d.actividades.filter(a => a.fecha && ['tarea', 'entrega', 'examen'].includes(a.tipo) && !!a.hecho === (filtro === 'hechas')).sort((a, b) => a.fecha!.localeCompare(b.fecha!))
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Mis pendientes</h1>
      <div className="flex gap-2">{(['pendientes', 'hechas'] as const).map(x => <Boton key={x} tipo={filtro === x ? 'primario' : 'suave'} onClick={() => setFiltro(x)}>{x === 'hechas' ? 'Cumplidas' : 'Pendientes'}</Boton>)}</div>
      <Tarjeta>
        <ul className="divide-y divide-line">
          {lista.map(a => (
            <li key={a.id} className="flex items-center gap-3 py-3">
              <input type="checkbox" className="!h-5 !w-5 accent-sage-dark" checked={!!a.hecho} aria-label={`Marcar ${a.titulo}`} onChange={() => set(x => ({ ...x, actividades: x.actividades.map(y => y.id === a.id ? { ...y, hecho: !y.hecho } : y) }))} />
              <div className="min-w-0 flex-1"><p className={`text-sm font-medium ${a.hecho ? 'line-through text-slate-400' : ''}`}>{a.titulo}</p>
                <p className="text-xs text-slate-500">{a.materia ? a.materia + ' · ' : ''}{corta(a.fecha!)}{!a.hecho && ` · ${cuando(a.fecha!)}`}</p>
                <div className="mt-1 flex gap-1"><Etiqueta v={a.tipo} />{!a.hecho && <Etiqueta v={prioridadDe(a)} />}</div></div>
              <Boton tipo="texto" onClick={() => setEdit(a.id)}>Editar</Boton>
            </li>
          ))}
          {!lista.length && <li className="py-3 text-sm text-slate-500">No hay actividades aquí.</li>}
        </ul>
      </Tarjeta>
      <Tarjeta titulo={edit ? 'Editar' : 'Nuevo pendiente'}>
        <Formulario key={edit ?? 'nuevo'} d={d} set={set} tipos={['tarea', 'entrega', 'examen']} inicial={d.actividades.find(a => a.id === edit)} cerrar={() => setEdit(null)} />
      </Tarjeta>
    </div>
  )
}
