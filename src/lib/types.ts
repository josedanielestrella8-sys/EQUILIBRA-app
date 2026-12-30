export type Tipo = 'tarea' | 'entrega' | 'examen' | 'clase' | 'trabajo' | 'personal'
/** Actividad con fecha (puntual) o con día de la semana (se repite cada semana). */
export interface Actividad {
  id: string; tipo: Tipo; titulo: string; materia?: string
  fecha?: string; dia?: number; inicio?: string; fin?: string; hecho?: boolean
}
export type Animo = 'Muy bien' | 'Bien' | 'Neutral' | 'Cansado' | 'Estresado'
export type Tiempo = 15 | 30 | 60 | 120 | 180
export type Jornada = 'Tranquila' | 'Normal' | 'Exigente'
export type Prioridad = 'Estudiar' | 'Realizar tareas' | 'Prepararme para un examen' | 'Descansar' | 'Organizar mis actividades'
export interface CheckIn { fecha: string; animo: Animo; tiempo: Tiempo; jornada: Jornada; prioridad: Prioridad }
export interface Mensaje { id: string; de: 'bot' | 'yo'; texto: string; hora: string }
export interface Datos { nombre: string; asistente?: string; listo?: boolean; materias: string[]; actividades: Actividad[]; checkins: CheckIn[]; chat: Mensaje[] }
