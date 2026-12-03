import Header from './componentes/Header/Header'
import Home from './componentes/Home/Home'
import About from "./componentes/About/About"
import Portfolio from './componentes/Portfolio/Portfolio'
import Contatos from './componentes/Contatos/Contatos'

import "./styles/base/reset.css"
import "./styles/base/base.css"

function App() {
  return (
    <>
      <Header />
      <Home />
      <About />
      <Portfolio />
      <Contatos />
    </>
  )
}

export default App
