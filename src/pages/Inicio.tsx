import type { Props } from '../app'
import { analizarSemana, delDia, pendientes } from '../lib/analisis'
import { corta, cuando, hoy, nombreTiempo } from '../lib/fechas'
import { Alerta } from '../components/Alerta'
import { Boton, Etiqueta, Tarjeta } from '../components/ui'

export function Inicio({ d, ir, enviar }: Props) {
  const c = d.checkins.find(x => x.fecha === hoy())
  const p = pendientes(d), al = analizarSemana(d), agenda = delDia(d, hoy())
  const h = new Date().getHours()
  const checkin = () => { ir('chat'); enviar('Hacer check-in') }
  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-navy p-6 text-white">
        <p className="text-sm text-sage">Organiza tu tiempo, equilibra tu vida.</p>
        <h1 className="mt-1 text-2xl font-semibold">{h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'}, {d.nombre}</h1>
        <p className="mt-1 text-sm text-slate-300">{c ? 'Ya registraste tu día. Vamos a tu ritmo.' : 'Cuéntame cómo estás y armamos un plan realista.'}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={() => ir('chat')} className="rounded-xl bg-sage px-4 py-2 text-sm font-semibold text-navy">Abrir chat</button>
          <button onClick={checkin} className="rounded-xl border border-white/30 px-4 py-2 text-sm font-semibold">{c ? 'Actualizar check-in' : 'Hacer check-in (2 min)'}</button>
        </div>
      </div>
      {al && <Alerta a={al} />}
      <div className="grid gap-4 sm:grid-cols-3">
        {[['Estado del día', c?.animo ?? 'Sin registrar'], ['Tiempo disponible', c ? nombreTiempo(c.tiempo) : 'Sin registrar'], ['Actividades pendientes', String(p.length)]].map(([k, v]) => (
          <Tarjeta key={k}><p className="text-xs text-slate-500">{k}</p><p className="font-display mt-1 text-xl font-semibold">{v}</p></Tarjeta>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Tarjeta titulo="Próximos exámenes y entregas" extra={<Boton tipo="texto" onClick={() => ir('pendientes')}>Ver todo</Boton>}>
          <ul className="divide-y divide-line">{p.slice(0, 4).map(a => (
            <li key={a.id} className="flex items-center justify-between gap-3 py-2 text-sm"><div><p className="font-medium">{a.titulo}</p><p className="text-xs text-slate-500">{corta(a.fecha!)} · {cuando(a.fecha!)}</p></div><Etiqueta v={a.tipo} /></li>
          ))}{!p.length && <li className="text-sm text-slate-500">Nada pendiente.</li>}</ul>
        </Tarjeta>
        <Tarjeta titulo="Tu día de hoy" extra={<Boton tipo="texto" onClick={() => ir('plan')}>Semana</Boton>}>
          <ul className="space-y-2">{agenda.map(a => (
            <li key={a.id} className="flex items-center gap-3 text-sm"><span className="w-12 tabular-nums text-slate-500">{a.inicio ?? '—'}</span><span className="flex-1">{a.titulo}</span><Etiqueta v={a.tipo} /></li>
          ))}{!agenda.length && <li className="text-sm text-slate-500">Hoy no tienes actividades registradas.</li>}</ul>
        </Tarjeta>
      </div>
    </div>
  )
}
