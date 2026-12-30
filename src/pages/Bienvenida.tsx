import { useState } from 'react'
import { DEDICATORIA } from '../regalo'
import { guardarCodigo } from '../lib/ia'
import { Boton, Tarjeta } from '../components/ui'
import { TEMAS } from './Colores'

export function Bienvenida({ tema, elegir, listo }: { tema: string; elegir: (t: string) => void; listo: (nombre: string, asistente: string) => void }) {
  const [n, setN] = useState(''), [a, setA] = useState(''), [c, setC] = useState('')
  return (
    <div className="mx-auto max-w-md space-y-4 px-4 pt-[calc(env(safe-area-inset-top)+2rem)] pb-10">
      <h1 className="text-2xl font-semibold">¡Hola! Bienvenida a EQUILIBRA 💚</h1>
      {DEDICATORIA && <Tarjeta><p className="whitespace-pre-line text-sm">{DEDICATORIA}</p></Tarjeta>}
      <form className="space-y-3" onSubmit={e => { e.preventDefault(); if (!n.trim()) return; guardarCodigo(c); listo(n.trim(), a.trim() || 'EQUILIBRA') }}>
        <label className="block text-sm">¿Cómo te llamas?<input required maxLength={30} value={n} onChange={e => setN(e.target.value)} /></label>
        <label className="block text-sm">Ponle nombre a tu asistente<input maxLength={30} value={a} onChange={e => setA(e.target.value)} placeholder="EQUILIBRA" /></label>
        <label className="block text-sm">Código de acceso al chat<input value={c} onChange={e => setC(e.target.value)} autoCapitalize="none" autoCorrect="off" /></label>
        <div className="flex flex-wrap gap-2">{TEMAS.map(t => <button type="button" key={t.id} onClick={() => elegir(t.id)} aria-pressed={tema === t.id} className={`rounded-full border-2 px-3 py-1 text-xs ${tema === t.id ? 'border-sage-dark bg-sage-light' : 'border-line bg-white'}`}>{t.nombre}</button>)}</div>
        <Boton submit>Empezar</Boton>
      </form>
      <p className="text-xs text-slate-500">Tus registros se guardan en este teléfono. Cuando usas el chat, tu mensaje y tu agenda se envían a Google Gemini para responderte; en el plan gratuito Google puede usarlos para mejorar sus modelos.</p>
    </div>
  )
}
