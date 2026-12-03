import Header from '../componentes/Header/Header'
import Home from '../componentes/Home/Home'
import About from "../componentes/About/About"
import Portfolio from '../componentes/Portfolio/Portfolio'
import Contacts from '../componentes/Contacts/Contacts'

import "./styles/reset.css"
import "./styles/base.css"

function App() {
  return (
    <>
      <Header />
      <Home />
      <About />
      <Portfolio />
      <Contacts />
    </>
  )
}

export default App
