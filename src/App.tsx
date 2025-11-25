import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Sobre } from './components/Sobre'
import { Especialidades } from './components/Especialidades'
import { Tecnologia } from './components/Tecnologia'
import { Depoimentos } from './components/Depoimentos'
import { Agendamento } from './components/Agendamento'
import { Localizacao } from './components/Localizacao'
import { Contato } from './components/Contato'
import { Footer } from './components/Footer'
import { ToastProvider } from './contexts/ToastContext'

function App() {
  return (
    <ToastProvider>
      <div className="min-h-screen">
        <Navbar />
        <Hero />
        <Sobre />
        <Especialidades />
        <Tecnologia />
        <Depoimentos />
        <Agendamento />
        <Localizacao />
        <Contato />
        <Footer />
      </div>
    </ToastProvider>
  )
}

export default App

