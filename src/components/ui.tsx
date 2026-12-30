import type { ReactNode } from 'react'
export const Tarjeta = ({ titulo, extra, children, className = '' }: { titulo?: string; extra?: ReactNode; children: ReactNode; className?: string }) => (
  <section className={`rounded-2xl border border-line bg-white p-5 ${className}`}>
    {titulo && <div className="mb-3 flex items-center justify-between gap-2"><h2 className="font-semibold">{titulo}</h2>{extra}</div>}
    {children}
  </section>
)
export const Boton = ({ children, onClick, tipo = 'primario', submit }: { children: ReactNode; onClick?: () => void; tipo?: 'primario' | 'suave' | 'texto'; submit?: boolean }) => (
  <button type={submit ? 'submit' : 'button'} onClick={onClick} className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${tipo === 'primario' ? 'bg-navy text-white hover:bg-navy-soft' : tipo === 'suave' ? 'bg-sage-light text-sage-dark hover:brightness-95' : 'text-slate-500 hover:text-navy'}`}>{children}</button>
)
export const COLOR: Record<string, string> = { examen: 'bg-rose-100 text-rose-800', entrega: 'bg-amber-100 text-amber-800', tarea: 'bg-sky-100 text-sky-800', clase: 'bg-indigo-100 text-indigo-800', trabajo: 'bg-slate-200 text-slate-800', personal: 'bg-sage-light text-sage-dark', Alta: 'bg-rose-100 text-rose-800', Media: 'bg-amber-100 text-amber-800', Baja: 'bg-slate-100 text-slate-600' }
export const Etiqueta = ({ v }: { v: string }) => <span className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${COLOR[v] ?? 'bg-mist'}`}>{v}</span>
export const ICONOS: Record<string, string> = {
  colores: 'M12 3s7 7.5 7 12a7 7 0 01-14 0c0-4.5 7-12 7-12z',
  inicio: 'M3 11l9-8 9 8M5 9.5V21h14V9.5', chat: 'M4 5h16v11H9l-5 4z', plan: 'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4',
  pendientes: 'M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2', bienestar: 'M12 20s-8-5-8-11a4.5 4.5 0 018-3 4.5 4.5 0 018 3c0 6-8 11-8 11z', micro: 'M3 5h7a2 2 0 012 2v13a2 2 0 00-2-2H3zM21 5h-7a2 2 0 00-2 2v13a2 2 0 012-2h7z',
}
export const Icono = ({ n }: { n: string }) => <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={ICONOS[n]} /></svg>
