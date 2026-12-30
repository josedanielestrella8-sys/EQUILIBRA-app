import type { Datos, Actividad } from './types'
import { iso, sumar } from './fechas'
export function datosDemo(): Datos {
  const f = (n: number) => iso(sumar(n))
  const materias = ['Estadística', 'Contabilidad', 'Programación', 'Metodología']
  let i = 0
  const a = (x: Omit<Actividad, 'id'>): Actividad => ({ id: 'd' + i++, ...x })
  const actividades: Actividad[] = [
    a({ tipo: 'entrega', titulo: 'Informe de costos', materia: 'Contabilidad', fecha: f(2) }),
    a({ tipo: 'examen', titulo: 'Examen parcial: probabilidad', materia: 'Estadística', fecha: f(4), inicio: '08:00', fin: '10:00' }),
    a({ tipo: 'tarea', titulo: 'Ejercicios de funciones', materia: 'Programación', fecha: f(3) }),
    a({ tipo: 'tarea', titulo: 'Fichas bibliográficas', materia: 'Metodología', fecha: f(6) }),
    a({ tipo: 'examen', titulo: 'Examen de fin de unidad', materia: 'Contabilidad', fecha: f(11) }),
    a({ tipo: 'tarea', titulo: 'Lectura del capítulo 3', materia: 'Metodología', fecha: f(-1), hecho: true }),
    ...[1, 2, 3, 4, 5].map(d => a({ tipo: 'trabajo', titulo: 'Trabajo en cafetería', dia: d, inicio: '13:00', fin: '19:00' })),
    a({ tipo: 'trabajo', titulo: 'Turno de sábado', dia: 6, inicio: '09:00', fin: '15:00' }),
    a({ tipo: 'clase', titulo: 'Estadística', materia: 'Estadística', dia: 1, inicio: '07:00', fin: '09:00' }),
    a({ tipo: 'clase', titulo: 'Contabilidad', materia: 'Contabilidad', dia: 2, inicio: '07:00', fin: '09:00' }),
    a({ tipo: 'clase', titulo: 'Programación', materia: 'Programación', dia: 3, inicio: '09:00', fin: '11:00' }),
    a({ tipo: 'clase', titulo: 'Metodología', materia: 'Metodología', dia: 4, inicio: '07:00', fin: '09:00' }),
    a({ tipo: 'personal', titulo: 'Almuerzo en familia', dia: 0, inicio: '12:30', fin: '14:00' }),
  ]
  const animos = ['Bien', 'Neutral', 'Cansado', 'Bien', 'Estresado', 'Cansado'] as const
  const checkins = animos.map((animo, k) => ({ fecha: f(k - 6), animo, tiempo: ([60, 30, 30, 120, 15, 30] as const)[k], jornada: (k > 3 ? 'Exigente' : 'Normal') as 'Exigente' | 'Normal', prioridad: 'Realizar tareas' as const }))
  return { nombre: 'Estudiante', materias, actividades, checkins, chat: [] }
}
export const datosVacios = (): Datos => ({ nombre: '', materias: [], actividades: [], checkins: [], chat: [] })
