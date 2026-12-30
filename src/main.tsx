import { useCallback, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import type { CheckIn, Datos, Mensaje } from './lib/types'
import { repositorioLocal as repo } from './lib/repositorio'
import { asistenteLocal as bot, MENU, esRiesgo, type Borrador } from './lib/asistente'
import { Icono } from './components/ui'
import { Inicio } from './pages/Inicio'
import { Chat } from './pages/Chat'
import { Plan } from './pages/Plan'
import { Pendientes } from './pages/Pendientes'
import { Bienestar } from './pages/Bienestar'
import { Micro } from './pages/Micro'
import { TEMAS } from './pages/Colores'
import { Ajustes } from './pages/Ajustes'
import { Bienvenida } from './pages/Bienvenida'
import { preguntarIA } from './lib/ia'

const NAV = [['inicio', 'Inicio'], ['chat', 'Chat'], ['plan', 'Planificación'], ['pendientes', 'Pendientes'], ['bienestar', 'Bienestar'], ['micro', 'Repasos'], ['ajustes', 'Ajustes']]
const msj = (de: Mensaje['de'], texto: string): Mensaje => ({ id: Math.random().toString(36).slice(2), de, texto, hora: new Date().toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' }) })
const desdeHash = () => NAV.some(n => n[0] === location.hash.slice(1)) ? location.hash.slice(1) : 'inicio'

const leerTema = () => { try { const t = localStorage.getItem('equilibra-tema'); if (TEMAS.some(x => x.id === t)) return t! } catch { /* sin almacenamiento */ } return 'original' }
document.documentElement.dataset.tema = leerTema()

function App() {
  const [tema, setTema] = useState(leerTema)
  const elegir = (t: string) => { setTema(t); document.documentElement.dataset.tema = t; try { localStorage.setItem('equilibra-tema', t) } catch { /* solo memoria */ } }
  const [d, setD] = useState<Datos>(() => repo.cargar())
  const [vista, setVista] = useState(desdeHash)
  const [opciones, setOpciones] = useState(MENU)
  const [escribiendo, setEscribiendo] = useState(false)
  const datos = useRef(d)
  const borrador = useRef<Borrador | null>(null)
  const set = useCallback((f: (d: Datos) => Datos) => { datos.current = f(datos.current); setD(datos.current); repo.guardar(datos.current) }, [])
  const ir = useCallback((v: string) => { setVista(v); try { history.replaceState(null, '', '#' + v) } catch { /* marco restringido */ } window.scrollTo(0, 0) }, [])
  useEffect(() => { const f = () => setVista(desdeHash()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  useEffect(() => {
    if (vista === 'chat' && datos.current.nombre && !datos.current.chat.length) set(x => ({ ...x, chat: [msj('bot', `¡Hola, ${x.nombre}! 👋 Soy ${x.asistente || 'EQUILIBRA'}. ¿Cómo te sientes hoy y cuánto tiempo tienes? Puedes escribirme o elegir una opción.`)] }))
  }, [vista, d.chat.length, set])

  const ocupado = useRef(false)
  const enviar = useCallback(async (texto: string) => {
    if (ocupado.current) return
    ocupado.current = true
    set(x => ({ ...x, chat: [...x.chat, msj('yo', texto.slice(0, 1000))].slice(-200) }))
    setEscribiendo(true); setOpciones([])
    const responder = (textos: string[], ops: string[], checkin?: CheckIn) => {
      set(x => ({ ...x, chat: [...x.chat, ...textos.map(t => msj('bot', t))],
        checkins: checkin ? [...x.checkins.filter(c => c.fecha !== checkin.fecha), checkin] : x.checkins }))
      setOpciones(ops); setEscribiendo(false); ocupado.current = false
    }
    // Check-in, accesos rápidos y situaciones de riesgo se atienden en el teléfono
    if (borrador.current || MENU.includes(texto) || /check.?in/i.test(texto) || esRiesgo(texto)) {
      const r = bot.responder(texto, datos.current, borrador.current)
      borrador.current = r.borrador
      setTimeout(() => responder(r.textos, r.opciones, r.checkin), 400)
      return
    }
    const ia = await preguntarIA(datos.current)
    if (ia.texto) return responder([ia.texto], MENU)
    const r = bot.responder(texto, datos.current, null)
    borrador.current = r.borrador
    responder([`(Modo básico) ${ia.aviso}`, ...r.textos], r.opciones, r.checkin)
  }, [set])

  const nuevaConversacion = () => { borrador.current = null; setOpciones(MENU); set(x => ({ ...x, chat: [] })) }
  if (!d.nombre && !d.listo) return <Bienvenida tema={tema} elegir={elegir} listo={(nombre, asistente) => { set(x => ({ ...x, nombre, asistente, listo: true })); ir('inicio') }} />

  const p = { d, set, ir, enviar }
  return (
    <div className="md:flex">
      <nav className="fixed inset-x-0 bottom-0 z-10 flex pb-[env(safe-area-inset-bottom)] border-t border-line bg-white md:sticky md:top-0 md:h-dvh md:w-56 md:shrink-0 md:flex-col md:gap-1 md:border-t-0 md:border-r md:p-4">
        <div className="mb-6 hidden md:block"><p className="font-display text-xl font-bold">EQUI<span className="text-sage-dark">LIBRA</span></p><p className="text-xs text-slate-500">Organiza tu tiempo, equilibra tu vida.</p></div>
        {NAV.map(([v, n]) => (
          <button key={v} onClick={() => ir(v)} aria-current={vista === v ? 'page' : undefined} className={`flex min-w-0 flex-1 flex-col items-center gap-1 py-2 text-[10px] md:flex-none md:flex-row md:gap-3 md:rounded-xl md:px-3 md:py-2.5 md:text-sm ${vista === v ? 'font-semibold text-sage-dark md:bg-sage-light' : 'text-slate-500'}`}>
            <Icono n={v === 'ajustes' ? 'colores' : v} /><span className="max-w-full truncate">{v === 'plan' ? <><span className="md:hidden">Semana</span><span className="hidden md:inline">Mi planificación</span></> : n}</span>
          </button>
        ))}
        <p className="mt-auto hidden text-xs text-slate-400 md:block">Loja, Ecuador</p>
      </nav>
      <main className="mx-auto w-full min-w-0 max-w-6xl p-4 pt-[calc(env(safe-area-inset-top)+1rem)] pb-[calc(env(safe-area-inset-bottom)+6rem)] md:p-8">
        {vista === 'inicio' && <Inicio {...p} />}
        {vista === 'chat' && <Chat {...p} opciones={opciones} escribiendo={escribiendo} nueva={nuevaConversacion} />}
        {vista === 'plan' && <Plan {...p} />}
        {vista === 'pendientes' && <Pendientes {...p} />}
        {vista === 'bienestar' && <Bienestar {...p} />}
        {vista === 'micro' && <Micro {...p} />}
        {vista === 'ajustes' && <Ajustes {...p} tema={tema} elegir={elegir} />}
      </main>
    </div>
  )
}
if ('serviceWorker' in navigator && import.meta.env.PROD) navigator.serviceWorker.register('/sw.js').catch(() => {})
navigator.storage?.persist?.().catch(() => {})
createRoot(document.getElementById('root')!).render(<App />)
