import type { Alerta as A } from '../lib/analisis'
export const Alerta = ({ a }: { a: A }) => (
  <div role="alert" className={`rounded-2xl border p-4 ${a.critica ? 'border-rose-200 bg-rose-50' : 'border-amber-200 bg-amber-50'}`}>
    <p className="font-display font-semibold">⚠️ {a.titulo}</p>
    <p className="mt-1 text-sm">{a.motivos.join(' · ')}</p>
    <p className="mt-2 text-sm text-slate-600">{a.sugerencia}</p>
  </div>
)
