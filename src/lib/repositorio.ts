/** Capa de almacenamiento. Para usar Supabase, implementa esta misma interfaz (auth + tablas). */
import type { Datos } from './types'
import { datosVacios } from './demo'
export interface Repositorio { cargar(): Datos; guardar(d: Datos): void }
const CLAVE = 'equilibra-personal-v1'
export const repositorioLocal: Repositorio = {
  cargar() {
    try { const s = localStorage.getItem(CLAVE); if (s) return JSON.parse(s) as Datos } catch { /* sin almacenamiento */ }
    return datosVacios()
  },
  guardar(d) { try { localStorage.setItem(CLAVE, JSON.stringify(d)) } catch { /* solo memoria */ } },
}
