import type { Datos } from './lib/types'
export interface Props { d: Datos; set: (f: (d: Datos) => Datos) => void; ir: (v: string) => void; enviar: (t: string) => void }
