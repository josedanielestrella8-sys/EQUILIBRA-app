import { useEffect, useState } from 'react'
import type { Props } from '../app'
import { actividadRepaso } from '../lib/micro'
import { hoy } from '../lib/fechas'
import { Boton, Tarjeta } from '../components/ui'

export function Micro({ d }: Props) {
  const libre = d.checkins.find(c => c.fecha === hoy())?.tiempo
  const [min, setMin] = useState(libre && libre <= 15 ? 10 : 15)
  const [ver, setVer] = useState<number[]>([])
  const [seg, setSeg] = useState<number | null>(null)
  useEffect(() => { if (!seg) return; const id = setTimeout(() => setSeg(seg - 1), 1000); return () => clearTimeout(id) }, [seg])
  const a = actividadRepaso(d, min)
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Microaprendizaje</h1>
      <p className="text-sm text-slate-500">¿Cuánto tiempo tienes? Las actividades se basan en tus materias y en lo que está más cerca.</p>
      <div className="flex flex-wrap gap-2">{[5, 10, 15, 20].map(m => <Boton key={m} tipo={min === m ? 'primario' : 'suave'} onClick={() => { setMin(m); setVer([]); setSeg(null) }}>{m} min</Boton>)}</div>
      <Tarjeta titulo={a.titulo} extra={<span className="rounded-full bg-sage-light px-2 py-1 text-xs text-sage-dark">{a.tipo}</span>}>
        <ol className="list-decimal space-y-2 pl-5 text-sm">{a.pasos.map(p => <li key={p}>{p}</li>)}</ol>
        {a.preguntas && <div className="mt-4 space-y-2">{a.preguntas.map(([q, r], i) => (
          <button key={q} onClick={() => setVer(v => v.includes(i) ? v.filter(x => x !== i) : [...v, i])} className="block w-full rounded-xl border border-line p-3 text-left text-sm">
            <b>{q}</b><span className="mt-1 block text-slate-500">{ver.includes(i) ? r : 'Toca para ver la respuesta'}</span>
          </button>
        ))}</div>}
        <div className="mt-4 flex items-center gap-3">
          <Boton onClick={() => setSeg(seg ? null : a.minutos * 60)}>{seg ? 'Detener' : 'Iniciar temporizador'}</Boton>
          {seg !== null && <span className="font-display text-2xl tabular-nums">{seg === 0 ? '¡Listo! 🎉' : `${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, '0')}`}</span>}
        </div>
      </Tarjeta>
    </div>
  )
}
