import type { Actividad, CheckIn, Datos } from './types'
import { diasHasta, desdeIso, sumar, iso, cuando, nombreTiempo } from './fechas'

export const esPendiente = (a: Actividad) => !!a.fecha && !a.hecho && ['tarea', 'entrega', 'examen'].includes(a.tipo)
export const pendientes = (d: Datos) => d.actividades.filter(esPendiente).sort((a, b) => a.fecha!.localeCompare(b.fecha!))
export const delDia = (d: Datos, fecha: string) => d.actividades
  .filter(a => a.fecha ? a.fecha === fecha : a.dia === desdeIso(fecha).getDay())
  .sort((a, b) => (a.inicio ?? '24').localeCompare(b.inicio ?? '24'))
const horas = (a: Actividad) => a.inicio && a.fin ? Math.max(0, (+a.fin.slice(0, 2) * 60 + +a.fin.slice(3) - (+a.inicio.slice(0, 2) * 60 + +a.inicio.slice(3))) / 60) : 0

export function prioridadDe(a: Actividad): 'Alta' | 'Media' | 'Baja' {
  const n = diasHasta(a.fecha!)
  if (n <= 2 || (a.tipo === 'examen' && n <= 7)) return 'Alta'
  return n <= 7 ? 'Media' : 'Baja'
}
export interface Alerta { critica: boolean; titulo: string; motivos: string[]; sugerencia: string }
export function analizarSemana(d: Datos): Alerta | null {
  const prox = pendientes(d).filter(a => diasHasta(a.fecha!) <= 7)
  const examenes = prox.filter(a => a.tipo === 'examen').length
  const trabajos = prox.length - examenes
  const atrasadas = prox.filter(a => diasHasta(a.fecha!) < 0).length
  let trabajo = 0
  for (let i = 0; i < 7; i++) trabajo += delDia(d, iso(sumar(i))).filter(a => a.tipo === 'trabajo').reduce((s, a) => s + horas(a), 0)
  const puntos = examenes * 2 + trabajos + atrasadas + (trabajo >= 30 ? 2 : trabajo >= 20 ? 1 : 0)
  if (puntos < 3 || !prox.length) return null
  const motivos: string[] = []
  if (examenes) motivos.push(`${examenes} ${examenes === 1 ? 'examen' : 'exámenes'} en los próximos 7 días`)
  if (trabajos) motivos.push(`${trabajos} ${trabajos === 1 ? 'tarea o entrega cercana' : 'tareas o entregas cercanas'}`)
  if (atrasadas) motivos.push(`${atrasadas} ${atrasadas === 1 ? 'actividad atrasada' : 'actividades atrasadas'}`)
  if (trabajo >= 20) motivos.push(`${Math.round(trabajo)} horas de trabajo esta semana`)
  // Día con menos carga laboral antes de la primera fecha límite
  const limite = Math.max(1, diasHasta(prox[0].fecha!))
  const libres = Array.from({ length: limite }, (_, i) => iso(sumar(i)))
    .map(f => ({ f, h: delDia(d, f).reduce((s, a) => s + horas(a), 0) })).sort((a, b) => a.h - b.h)
  const dia = diasHasta(libres[0].f) === 0 ? 'hoy' : 'el ' + desdeIso(libres[0].f).toLocaleDateString('es-EC', { weekday: 'long' })
  const critica = puntos >= 5
  return { critica, titulo: critica ? 'Semana crítica' : 'Semana exigente', motivos,
    sugerencia: `Avanza «${prox[0].titulo}» ${dia}, que es tu día con menos horas ocupadas, en bloques de 25 minutos. Reparte lo demás en sesiones cortas.` }
}

export const sugiereSuave = (c?: CheckIn) => !!c && (c.animo === 'Cansado' || c.animo === 'Estresado' || c.jornada === 'Exigente')

export function recomendar(d: Datos, c: CheckIn): string {
  const prox = pendientes(d)
  const examen = prox.find(a => a.tipo === 'examen')
  const objetivo = c.prioridad === 'Prepararme para un examen' ? examen ?? prox[0]
    : c.prioridad === 'Realizar tareas' ? prox.find(a => a.tipo !== 'examen') ?? prox[0] : prox[0]
  const suave = sugiereSuave(c)
  const intro = c.animo === 'Estresado' ? 'Entiendo, vamos paso a paso.' : c.animo === 'Cansado' ? 'Entiendo, hoy vamos con calma.' : c.animo === 'Neutral' ? 'Gracias por contarme.' : '¡Qué bueno!'
  const libre = c.tiempo === 180 ? 'más de 2 horas' : nombreTiempo(c.tiempo)
  if (c.prioridad === 'Descansar') return `${intro} Descansar también es parte del plan. Desconéctate hoy${objetivo ? `; si te animas, dedica solo 10 minutos a mirar «${objetivo.titulo}» (${cuando(objetivo.fecha!)})` : ''}.`
  if (!objetivo) return `${intro} No tienes entregas registradas. Aprovecha tus ${libre} para repasar algo corto o descansar.`
  if (c.prioridad === 'Organizar mis actividades') return `${intro} Dedica 10 minutos a revisar «Mis pendientes». Lo primero es «${objetivo.titulo}» (${cuando(objetivo.fecha!)}).`
  const foco = c.tiempo === 15 ? 10 : c.tiempo === 30 ? (suave ? 15 : 20) : c.tiempo === 60 ? (suave ? 25 : 40) : (suave ? 50 : 75)
  const como = foco >= 40 ? `${foco} minutos en bloques de 25 con pausas` : `${foco} minutos`
  return `${intro} Tienes ${libre}: dedica ${como} a «${objetivo.titulo}» (${cuando(objetivo.fecha!)}) y después ${suave ? 'toma un descanso. No necesitas terminar todo hoy' : 'haz una pausa de 5 minutos'}.`
}
