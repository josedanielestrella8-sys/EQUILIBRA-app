import type { Datos } from './types'
import { pendientes } from './analisis'
export interface Micro { minutos: number; tipo: string; titulo: string; materia: string; pasos: string[]; preguntas?: [string, string][] }
const BANCO: Record<string, [string, string][]> = {
  'Estadística': [['¿Qué valores puede tomar una probabilidad?', 'De 0 a 1.'], ['¿Cuándo dos eventos son independientes?', 'Cuando uno no cambia la probabilidad del otro: P(A∩B) = P(A)·P(B).'], ['¿Qué mide la desviación estándar?', 'Cuánto se dispersan los datos respecto a la media.']],
  'Contabilidad': [['¿Cuál es la ecuación contable básica?', 'Activo = Pasivo + Patrimonio.'], ['¿Qué es un costo fijo?', 'El que no cambia con el nivel de producción en el corto plazo.'], ['¿Qué es el punto de equilibrio?', 'El nivel de ventas donde no hay ganancia ni pérdida.']],
  'Programación': [['¿Qué es una función?', 'Un bloque reutilizable que puede recibir datos y devolver un resultado.'], ['¿Qué hace un bucle «for»?', 'Repite instrucciones, normalmente un número conocido de veces.'], ['¿Qué es un parámetro?', 'Una variable que la función recibe al ser llamada.']],
}
export function actividadRepaso(d: Datos, minutos: number): Micro {
  const p = pendientes(d)
  const foco = p.find(a => a.tipo === 'examen') ?? p[0]
  const materia = foco?.materia || d.materias[0] || 'tu materia'
  const tema = foco ? `«${foco.titulo}»` : 'tu última clase'
  const preguntas = BANCO[materia] ?? [[`¿Cuál fue la idea principal de la última clase de ${materia}?`, 'Compárala con tus apuntes.'], ['Explica un concepto como si se lo contaras a un amigo.', 'Si te trabas, ese es el punto a repasar.']]
  if (minutos <= 5) return { minutos: 5, tipo: 'Conceptos clave', materia, titulo: `5 min · Conceptos de ${materia}`, pasos: [`Abre tus apuntes sobre ${tema}.`, 'Escribe 3 conceptos sin mirar.', 'Verifica y corrige.'] }
  if (minutos <= 10) return { minutos: 10, tipo: 'Preguntas rápidas', materia, titulo: `10 min · Preguntas de ${materia}`, pasos: ['Responde en voz alta antes de ver cada respuesta.'], preguntas }
  if (minutos <= 15) return { minutos: 15, tipo: 'Resumen corto', materia, titulo: `15 min · Resumen de ${materia}`, pasos: [`Lee lo esencial sobre ${tema} (6 min).`, 'Resume en 5 líneas con tus palabras (7 min).', 'Marca una duda para preguntar en clase (2 min).'] }
  return { minutos: 20, tipo: 'Ejercicio práctico', materia, titulo: `20 min · Práctica de ${materia}`, pasos: [`Elige un ejercicio relacionado con ${tema}.`, 'Resuélvelo sin ayuda (12 min).', 'Revisa el resultado y anota el error más importante (8 min).'] }
}
