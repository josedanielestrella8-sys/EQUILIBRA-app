import { useState } from 'react'
import type { Actividad, Datos, Tipo } from '../lib/types'
import { DIAS, hoy } from '../lib/fechas'
import { Boton } from './ui'

const NOMBRE: Record<Tipo, string> = { tarea: 'Tarea', entrega: 'Entrega', examen: 'Examen', clase: 'Horario de clase', trabajo: 'Horario de trabajo', personal: 'Actividad personal' }
export function Formulario({ d, set, tipos, inicial, cerrar }: { d: Datos; set: (f: (d: Datos) => Datos) => void; tipos: Tipo[]; inicial?: Actividad; cerrar: () => void }) {
  const base = { tipo: tipos[0], titulo: '', materia: '', fecha: hoy(), dia: 1, inicio: '', fin: '', repite: false }
  const [f, setF] = useState(inicial ? { ...base, ...inicial, repite: inicial.dia !== undefined } : base)
  const horario = f.tipo === 'clase' || f.tipo === 'trabajo'
  const semanal = horario || (f.tipo === 'personal' && f.repite)
  const c = (k: string, v: unknown) => setF(x => ({ ...x, [k]: v }))
  const guardar = (e: React.FormEvent) => {
    e.preventDefault()
    if (!f.titulo.trim() || (!semanal && !f.fecha)) return
    const a: Actividad = { id: inicial?.id ?? crypto.randomUUID?.() ?? String(Date.now()), tipo: f.tipo, titulo: f.titulo.trim(), materia: f.materia || undefined,
      fecha: semanal ? undefined : f.fecha, dia: semanal ? Number(f.dia) : undefined, inicio: f.inicio || undefined, fin: f.fin || undefined, hecho: inicial?.hecho }
    set(x => ({ ...x, actividades: inicial ? x.actividades.map(y => y.id === a.id ? a : y) : [...x.actividades, a] }))
    if (inicial) cerrar(); else setF(base)
  }
  return (
    <form onSubmit={guardar} className="grid gap-3 sm:grid-cols-3">
      <label className="text-xs text-slate-500">Tipo<select value={f.tipo} onChange={e => c('tipo', e.target.value)}>{tipos.map(t => <option key={t} value={t}>{NOMBRE[t]}</option>)}</select></label>
      <label className="text-xs text-slate-500 sm:col-span-2">Título<input required value={f.titulo} onChange={e => c('titulo', e.target.value)} placeholder="Ej.: Ensayo de economía" /></label>
      <label className="text-xs text-slate-500">Materia<select value={f.materia} onChange={e => c('materia', e.target.value)}><option value="">Ninguna</option>{d.materias.map(m => <option key={m}>{m}</option>)}</select></label>
      {semanal
        ? <label className="text-xs text-slate-500">Día (cada semana)<select value={f.dia} onChange={e => c('dia', e.target.value)}>{DIAS.map((n, i) => <option key={n} value={i}>{n}</option>)}</select></label>
        : <label className="text-xs text-slate-500">Fecha<input type="date" required value={f.fecha} onChange={e => c('fecha', e.target.value)} /></label>}
      <div className="flex gap-2"><label className="text-xs text-slate-500">Desde<input type="time" required={horario} value={f.inicio} onChange={e => c('inicio', e.target.value)} /></label><label className="text-xs text-slate-500">Hasta<input type="time" required={horario} value={f.fin} onChange={e => c('fin', e.target.value)} /></label></div>
      {f.tipo === 'personal' && <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="!w-auto" checked={f.repite} onChange={e => c('repite', e.target.checked)} /> Se repite cada semana</label>}
      <div className="flex gap-2 sm:col-span-3">
        <Boton submit>{inicial ? 'Guardar cambios' : 'Agregar'}</Boton>
        {inicial && <><Boton tipo="suave" onClick={() => { set(x => ({ ...x, actividades: x.actividades.filter(y => y.id !== inicial.id) })); cerrar() }}>Eliminar</Boton><Boton tipo="texto" onClick={cerrar}>Cancelar</Boton></>}
      </div>
    </form>
  )
}
