import { useState } from 'react'
import type { Props } from '../app'
import type { Datos } from '../lib/types'
import { DEDICATORIA } from '../regalo'
import { datosVacios } from '../lib/demo'
import { guardarCodigo, leerCodigo } from '../lib/ia'
import { Boton, Tarjeta } from '../components/ui'
import { Colores } from './Colores'

export function Ajustes({ d, set, tema, elegir }: Props & { tema: string; elegir: (t: string) => void }) {
  const [codigo, setCodigo] = useState(leerCodigo)
  const [aviso, setAviso] = useState('')
  const [confirmar, setConfirmar] = useState(false)
  const respaldar = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(d)], { type: 'application/json' }))
    a.download = 'equilibra-respaldo.json'; a.click()
  }
  const restaurar = async (f?: File) => {
    if (!f) return
    try {
      const x = JSON.parse(await f.text()) as Datos
      if (![x.materias, x.actividades, x.checkins, x.chat].every(Array.isArray)) throw new Error()
      set(() => x); setAviso('Respaldo restaurado ✓')
    } catch { setAviso('Ese archivo no es un respaldo válido.') }
  }
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Ajustes</h1>
      <Tarjeta titulo="Mi perfil">
        <label className="block text-xs text-slate-500">Mi nombre<input maxLength={30} value={d.nombre} onChange={e => set(x => ({ ...x, nombre: e.target.value }))} /></label>
        <label className="mt-2 block text-xs text-slate-500">Nombre de mi asistente<input maxLength={30} value={d.asistente ?? ''} onChange={e => set(x => ({ ...x, asistente: e.target.value }))} placeholder="EQUILIBRA" /></label>
        <label className="mt-2 block text-xs text-slate-500">Código de acceso al chat<input value={codigo} autoCapitalize="none" autoCorrect="off" onChange={e => { setCodigo(e.target.value); guardarCodigo(e.target.value) }} /></label>
      </Tarjeta>
      <Colores tema={tema} elegir={elegir} />
      <Tarjeta titulo="Mis datos">
        <p className="mb-3 text-sm text-slate-600">Haz un respaldo de vez en cuando para no perder tu información.</p>
        <Boton tipo="suave" onClick={respaldar}>Guardar respaldo</Boton>
        <label className="mt-3 block text-xs text-slate-500">Restaurar respaldo<input type="file" accept=".json,application/json" onChange={e => restaurar(e.target.files?.[0])} /></label>
        {aviso && <p className="mt-2 text-sm">{aviso}</p>}
        <div className="mt-3 flex gap-2">{confirmar ? <><Boton onClick={() => { set(x => ({ ...datosVacios(), nombre: x.nombre, asistente: x.asistente })); setConfirmar(false) }}>Sí, borrar</Boton><Boton tipo="texto" onClick={() => setConfirmar(false)}>Cancelar</Boton></> : <Boton tipo="texto" onClick={() => setConfirmar(true)}>Borrar mis registros</Boton>}</div>
      </Tarjeta>
      {DEDICATORIA && <Tarjeta titulo="Para ti 💚"><p className="whitespace-pre-line text-sm">{DEDICATORIA}</p></Tarjeta>}
    </div>
  )
}
