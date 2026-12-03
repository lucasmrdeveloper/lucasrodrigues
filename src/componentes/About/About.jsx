import SobreTexto from "./SobreTexto"
import Habilidades from "../Habilidades/Habilidades"

const About = () => (
    <section className="about" id="informacoes">
        <div className="about__container">
            <SobreTexto />
            <Habilidades />
        </div>
    </section>
)

export default About