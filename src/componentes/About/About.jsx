import AboutText from "./AboutText"
import Skills from "./Skills"

const About = () => (
    <section className="about" id="informacoes">
        <div className="about__container">
            <AboutText />
            <Skills />
        </div>
    </section>
)

export default About