import { useEffect, useRef, useState } from 'react'
import type { Props } from '../app'
import { analizarSemana } from '../lib/analisis'

export function Chat({ d, enviar, opciones, escribiendo, nueva }: Props & { opciones: string[]; escribiendo: boolean; nueva: () => void }) {
  const [t, setT] = useState('')
  const caja = useRef<HTMLDivElement>(null)
  useEffect(() => { caja.current?.scrollTo(0, caja.current.scrollHeight) }, [d.chat.length, escribiendo])
  const al = analizarSemana(d)
  return (
    <div className="mx-auto flex h-[calc(100dvh-9.5rem-env(safe-area-inset-top)-env(safe-area-inset-bottom))] max-w-2xl flex-col overflow-hidden rounded-3xl border border-line bg-white md:h-[calc(100dvh-4rem)]">
      <header className="flex items-center gap-3 bg-navy px-4 py-3 text-white">
        <div className="font-display grid h-10 w-10 place-items-center rounded-full bg-sage font-bold text-navy">{(d.asistente || 'E').charAt(0).toUpperCase()}</div>
        <div><h1 className="text-sm font-semibold">{d.asistente || 'EQUILIBRA'}</h1><p className="text-xs text-slate-300">{escribiendo ? 'escribiendo…' : 'Tu asistente personal'}</p></div>
        <button onClick={nueva} disabled={escribiendo} className="ml-auto rounded-lg border border-white/30 px-2 py-1 text-xs">Nueva</button>
      </header>
      {al && <p className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs">⚠️ <b>{al.titulo}:</b> {al.motivos.slice(0, 2).join(' · ')}</p>}
      <div ref={caja} className="flex-1 space-y-2 overflow-y-auto bg-mist p-4" aria-live="polite">
        {d.chat.map(m => (
          <div key={m.id} className={`flex ${m.de === 'yo' ? 'justify-end' : ''}`}>
            <div className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3 py-2 text-sm shadow-sm ${m.de === 'yo' ? 'rounded-br-sm bg-sage-light' : 'rounded-bl-sm bg-white'}`}>{m.texto}<span className="ml-2 text-[10px] text-slate-400">{m.hora}</span></div>
          </div>
        ))}
      </div>
      <div className="flex gap-2 overflow-x-auto px-3 pt-3">
        {opciones.map(o => <button key={o} onClick={() => enviar(o)} className="shrink-0 rounded-full border border-sage bg-white px-3 py-1.5 text-xs font-medium text-sage-dark hover:bg-sage-light">{o}</button>)}
      </div>
      <form className="flex gap-2 p-3" onSubmit={e => { e.preventDefault(); if (t.trim()) { enviar(t.trim()); setT('') } }}>
        <input value={t} onChange={e => setT(e.target.value)} maxLength={1000} placeholder="Ej.: estoy cansado y tengo 30 minutos" aria-label="Mensaje" />
        <button className="rounded-xl bg-navy px-4 text-sm font-semibold text-white">Enviar</button>
      </form>
    </div>
  )
}
