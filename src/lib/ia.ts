import type { Datos } from './types'
import { analizarSemana, delDia, pendientes } from './analisis'
import { hoy, iso, sumar, DIAS } from './fechas'

export const leerCodigo = () => { try { return localStorage.getItem('equilibra-codigo') ?? '' } catch { return '' } }
export const guardarCodigo = (c: string) => { try { localStorage.setItem('equilibra-codigo', c.trim()) } catch { /* solo memoria */ } }

export async function preguntarIA(d: Datos): Promise<{ texto?: string; aviso?: string }> {
  const contexto = {
    nombre: d.nombre, asistente: d.asistente, hoy: `${DIAS[new Date().getDay()]} ${hoy()}`, hora: new Date().toTimeString().slice(0, 5),
    materias: d.materias, checkinDeHoy: d.checkins.find(c => c.fecha === hoy()) ?? null,
    proximos7Dias: Array.from({ length: 7 }, (_, i) => iso(sumar(i))).map(f => ({ fecha: f, actividades: delDia(d, f).map(a => `${a.inicio ?? ''}-${a.fin ?? ''} ${a.tipo}: ${a.titulo}${a.hecho ? ' (hecho)' : ''}`) })),
    pendientes: pendientes(d).slice(0, 12).map(a => `${a.fecha} ${a.tipo}: ${a.titulo}`), alerta: analizarSemana(d)?.motivos ?? null,
  }
  try {
    const r = await fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json', 'x-codigo': encodeURIComponent(leerCodigo()) }, body: JSON.stringify({ mensajes: d.chat.slice(-12), contexto }) })
    if (r.ok) return { texto: (await r.json()).texto }
    if (r.status === 401) return { aviso: 'Falta el código de acceso o no coincide. Escríbelo en Ajustes.' }
    if (r.status === 503) return { aviso: 'El chat inteligente todavía no está configurado en Vercel.' }
    return { aviso: 'No pude conectar con la inteligencia artificial (puede ser el límite gratuito). Intenta en un rato.' }
  } catch { return { aviso: 'Parece que no hay internet.' } }
}
