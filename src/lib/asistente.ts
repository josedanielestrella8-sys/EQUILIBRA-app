/** Motor conversacional por reglas. Para usar IA, implementa la interfaz Asistente
 *  llamando a tu servidor (nunca pongas la clave de API en el navegador). */
import type { Animo, CheckIn, Datos, Jornada, Prioridad, Tiempo } from './types'
import { analizarSemana, pendientes, recomendar } from './analisis'
import { corta, cuando, hoy, nombreTiempo } from './fechas'
import { actividadRepaso } from './micro'

export type Borrador = Partial<CheckIn>
export interface Respuesta { textos: string[]; opciones: string[]; borrador: Borrador | null; checkin?: CheckIn }
export interface Asistente { responder(texto: string, d: Datos, borrador: Borrador | null): Respuesta }

export const ANIMOS: Animo[] = ['Muy bien', 'Bien', 'Neutral', 'Cansado', 'Estresado']
export const TIEMPOS: Tiempo[] = [15, 30, 60, 120, 180]
export const JORNADAS: Jornada[] = ['Tranquila', 'Normal', 'Exigente']
export const PRIORIDADES: Prioridad[] = ['Estudiar', 'Realizar tareas', 'Prepararme para un examen', 'Descansar', 'Organizar mis actividades']
export const MENU = ['Hacer check-in', '¿Qué tengo pendiente?', 'Dame un repaso', 'Quiero una pausa', '¿Cómo viene mi semana?']

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

function leerAnimo(t: string): Animo | undefined {
  if (/estresad|agobiad|ansios|abrumad|presionad/.test(t)) return 'Estresado'
  if (/cansad|agotad|con sueno|sin energia|rendid/.test(t)) return 'Cansado'
  if (/muy bien|excelente|genial/.test(t)) return 'Muy bien'
  if (/neutral|normal|mas o menos|regular/.test(t)) return 'Neutral'
  if (/\bbien\b/.test(t)) return 'Bien'
}
function leerTiempo(t: string): Tiempo | undefined {
  if (/mas de (2|dos) horas|toda la tarde/.test(t)) return 180
  if (/(2|dos) horas/.test(t)) return 120
  if (/media hora/.test(t)) return 30
  if (/(1|una) hora/.test(t)) return 60
  const m = t.match(/(\d+)\s*min/)
  if (m) { const n = +m[1]; return n < 30 ? 15 : n < 60 ? 30 : n < 120 ? 60 : n === 120 ? 120 : 180 }
}
const PREGUNTAS = {
  animo: { t: '¿Cómo te sientes hoy?', o: ANIMOS as string[] },
  tiempo: { t: '¿Cuánto tiempo tienes disponible hoy?', o: TIEMPOS.map(nombreTiempo) },
  jornada: { t: '¿Cómo estuvo tu jornada laboral o académica?', o: JORNADAS as string[] },
  prioridad: { t: '¿Cuál es tu prioridad para hoy?', o: PRIORIDADES as string[] },
}
const ORDEN = ['animo', 'tiempo', 'jornada', 'prioridad'] as const

function seguirCheckin(d: Datos, b: Borrador, prefijo: string[] = []): Respuesta {
  const falta = ORDEN.find(k => b[k] === undefined)
  if (falta) return { textos: [...prefijo, PREGUNTAS[falta].t], opciones: PREGUNTAS[falta].o, borrador: b }
  const c = { ...(b as CheckIn), fecha: hoy() }
  const al = analizarSemana(d)
  return { textos: [recomendar(d, c), ...(al ? [`⚠️ ${al.titulo}: ${al.motivos.join(', ')}. ${al.sugerencia}`] : [])],
    opciones: ['Dame un repaso', 'Quiero una pausa', '¿Qué tengo pendiente?', 'Hacer check-in'], borrador: null, checkin: c }
}

export const RIESGO = /suicid|matarme|quitarme la vida|no quiero (seguir )?viv|quiero morir|hacerme dano|autoles|cortarme|no (puedo|aguanto) mas/
export const esRiesgo = (s: string) => RIESGO.test(norm(s))

export const asistenteLocal: Asistente = {
  responder(texto, d, borrador) {
    const t = norm(texto)
    const r = (textos: string[], opciones = MENU): Respuesta => ({ textos, opciones, borrador: null })
    if (/suicid|matarme|quitarme la vida|no quiero (seguir )?viv|quiero morir|hacerme dano|autoles|cortarme|no (puedo|aguanto) mas/.test(t))
      return r(['Siento mucho que estés pasando por algo tan pesado. No tienes que enfrentarlo sin ayuda.',
        'Por favor, busca ahora a una persona: llama al 171 (opción 6) para apoyo psicológico, o al 911 si estás en peligro. Si puedes, avisa a alguien de confianza y pídele que te acompañe.',
        'Soy un asistente de organización y no reemplazo la ayuda profesional.'], [])
    const b: Borrador = { ...(borrador ?? {}) }
    if (/cancelar|salir/.test(t)) return r(['Listo, lo dejamos aquí. ¿En qué te ayudo?'])
    if (/check|empezar/.test(t)) return seguirCheckin(d, {}, ['Vamos, toma menos de dos minutos.'])
    if (/pendiente|entrega|examen(es)?\?|que tengo/.test(t) && !PRIORIDADES.some(p => norm(p) === t)) {
      const p = pendientes(d).slice(0, 5)
      return r([p.length ? 'Esto es lo más próximo:\n' + p.map(a => `• ${a.titulo} · ${corta(a.fecha!)} (${cuando(a.fecha!)})`).join('\n') : 'No tienes pendientes registrados. Puedes agregarlos en «Mis pendientes».'])
    }
    if (/repas|microaprend|pregunta rapida/.test(t)) { const m = actividadRepaso(d, 15); return r([`${m.titulo}\n${m.pasos.map((p, i) => `${i + 1}. ${p}`).join('\n')}`]) }
    if (/pausa|respir|relaj|descanso/.test(t) && t !== 'descansar') return r(['Respira conmigo: inhala 4 segundos, sostén 4 y exhala 6. Repítelo 5 veces.', 'Después levántate, estira los hombros y mira algo lejano un minuto.'])
    if (/semana|alerta/.test(t)) { const a = analizarSemana(d); return r([a ? `⚠️ ${a.titulo}: ${a.motivos.join(', ')}.\n${a.sugerencia}` : 'Tu semana se ve manejable. ¡Sigue así!']) }

    // Entendimiento de texto libre para el check-in
    const exacta = (l: string[]) => l.find(x => norm(x) === t)
    const siguiente = borrador ? ORDEN.find(k => borrador[k] === undefined) : undefined
    const jornada = JORNADAS.find(j => t.includes(norm(j)))
    if (siguiente === 'jornada' && jornada) b.jornada = jornada
    else if (siguiente === 'prioridad') {
      b.prioridad = (exacta(PRIORIDADES) as Prioridad) ?? (/examen/.test(t) ? 'Prepararme para un examen' : /tarea|deber/.test(t) ? 'Realizar tareas' : /estudi/.test(t) ? 'Estudiar' : /descans/.test(t) ? 'Descansar' : /organi/.test(t) ? 'Organizar mis actividades' : undefined)
    } else {
      const an = leerAnimo(t), ti = leerTiempo(t)
      if (an) b.animo = an
      if (ti) b.tiempo = ti
      if (/trabaje (toda|todo)|turno (largo|pesado)|dia pesado|jornada (dura|pesada|exigente)/.test(t)) b.jornada = 'Exigente'
      if (!an && !ti && !borrador) {
        if (/^(hola|buen[oa]s)/.test(t)) return r([`¡Hola! Soy ${d.asistente || 'EQUILIBRA'}. ¿Hacemos tu check-in de hoy?`])
        return r(['Todavía estoy aprendiendo. Puedo hacer tu check-in, mostrar pendientes, darte un repaso o una pausa.'])
      }
      // Mensaje espontáneo con estado y tiempo: responder de inmediato
      if (!borrador && b.animo && b.tiempo) { b.jornada ??= 'Normal'; b.prioridad ??= /examen/.test(t) ? 'Prepararme para un examen' : 'Realizar tareas' }
    }
    if (JSON.stringify(b) === JSON.stringify(borrador)) return seguirCheckin(d, b, ['No te entendí. Elige una opción o escribe «cancelar».'])
    return seguirCheckin(d, b)
  },
}
