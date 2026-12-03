import Header from '../components/Header/Header'
import Home from '../components/Home/Home'
import About from "../components/About/About"
import Portfolio from '../components/Portfolio/Portfolio'
import Contacts from '../components/Contacts/Contacts'

import "./styles/reset.css"
import "./styles/base.css"

const App = () => (
  <>
    <Header />
    <Home />
    <About />
    <Portfolio />
    <Contacts />
  </>
)

export default App
