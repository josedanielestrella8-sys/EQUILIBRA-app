export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const desdeIso = (s: string) => new Date(s + 'T12:00:00')
export const sumar = (dias: number, base = new Date()) => { const d = new Date(base); d.setDate(d.getDate() + dias); return d }
export const hoy = () => iso(new Date())
export const diasHasta = (f: string) => Math.round((desdeIso(f).getTime() - desdeIso(hoy()).getTime()) / 864e5)
export const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
export const corta = (f: string) => desdeIso(f).toLocaleDateString('es-EC', { weekday: 'short', day: 'numeric', month: 'short' })
export const cuando = (f: string) => { const n = diasHasta(f); return n < 0 ? `atrasada ${-n} d` : n === 0 ? 'hoy' : n === 1 ? 'mañana' : `en ${n} días` }
export const nombreTiempo = (t: number) => t === 180 ? 'Más de 2 horas' : t === 120 ? '2 horas' : t === 60 ? '1 hora' : `${t} minutos`
