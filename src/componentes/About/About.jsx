import SobreTexto from "./SobreTexto"
import Skills from "./Skills"

const About = () => (
    <section className="about" id="informacoes">
        <div className="about__container">
            <SobreTexto />
            <Skills />
        </div>
    </section>
)

export default About