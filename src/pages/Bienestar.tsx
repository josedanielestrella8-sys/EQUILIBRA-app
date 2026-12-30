import { useEffect, useState } from 'react'
import type { Props } from '../app'
import { corta, nombreTiempo } from '../lib/fechas'
import { sugiereSuave } from '../lib/analisis'
import { Boton, Tarjeta } from '../components/ui'

const NIVEL = { 'Muy bien': 5, 'Bien': 4, 'Neutral': 3, 'Cansado': 2, 'Estresado': 1 }
function Respiracion() {
  const [s, setS] = useState(-1)
  useEffect(() => { if (s < 0) return; const id = setTimeout(() => setS(s >= 69 ? -1 : s + 1), 1000); return () => clearTimeout(id) }, [s])
  const p = s % 14, fase = s < 0 ? 'Listo' : p < 4 ? 'Inhala' : p < 8 ? 'Sostén' : 'Exhala'
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="grid h-32 w-32 place-items-center rounded-full bg-sage-light font-display font-semibold text-sage-dark transition-transform duration-[3500ms]" style={{ transform: `scale(${s >= 0 && p < 8 ? 1.12 : 0.9})` }}>{fase}</div>
      <Boton onClick={() => setS(s < 0 ? 0 : -1)}>{s < 0 ? 'Empezar (70 s)' : 'Detener'}</Boton>
    </div>
  )
}
export function Bienestar({ d, set, ir, enviar }: Props) {
  const ult = [...d.checkins].sort((a, b) => a.fecha.localeCompare(b.fecha)).slice(-7)
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Mi bienestar</h1>
      <Tarjeta titulo="Cómo te has sentido" extra={<Boton tipo="suave" onClick={() => { ir('chat'); enviar('Hacer check-in') }}>Check-in</Boton>}>
        {ult.length ? <div className="flex h-44 items-end gap-2">{ult.map(c => (
          <div key={c.fecha} className="flex h-full flex-1 flex-col items-center justify-end gap-1 text-center">
            <span className="text-[10px] leading-tight">{c.animo}</span>
            <div className={`w-full max-w-10 rounded-t-lg ${NIVEL[c.animo] <= 2 ? 'bg-amber-300' : 'bg-sage'}`} style={{ height: NIVEL[c.animo] * 20 }} />
            <span className="text-[10px] leading-tight text-slate-500">{corta(c.fecha)}</span>
          </div>
        ))}</div> : <p className="text-sm text-slate-500">Aún no hay registros.</p>}
        {sugiereSuave(ult.at(-1)) && <p className="mt-3 rounded-xl bg-sage-light p-3 text-sm">Has tenido días pesados. Prueba un plan más flexible: sesiones cortas y un descanso real.</p>}
      </Tarjeta>
      <div className="grid gap-4 md:grid-cols-2">
        <Tarjeta titulo="Respiración sencilla"><Respiracion /></Tarjeta>
        <Tarjeta titulo="Ideas para una pausa"><ul className="list-disc space-y-2 pl-5 text-sm"><li>Cada 25 minutos de estudio, descansa 5.</li><li>Deja el celular lejos y estira cuello y hombros.</li><li>Toma agua y camina un par de minutos.</li><li>Reserva al menos un momento del día sin pendientes.</li></ul></Tarjeta>
      </div>
      <Tarjeta titulo="Historial">
        <ul className="divide-y divide-line">{[...ult].reverse().map(c => (
          <li key={c.fecha} className="flex items-center justify-between gap-2 py-2 text-sm"><span>{corta(c.fecha)} · <b>{c.animo}</b> · {nombreTiempo(c.tiempo)} · {c.jornada}</span><Boton tipo="texto" onClick={() => set(x => ({ ...x, checkins: x.checkins.filter(y => y.fecha !== c.fecha) }))}>Eliminar</Boton></li>
        ))}</ul>
      </Tarjeta>
      <p className="text-xs text-slate-500">EQUILIBRA no hace diagnósticos. Si necesitas apoyo, llama al 171 (opción 6); en una emergencia, al 911.</p>
    </div>
  )
}
