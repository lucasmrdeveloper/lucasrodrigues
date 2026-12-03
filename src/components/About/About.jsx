import AboutText from "./AboutText"
import Skills from "./Skills"

const About = () => (
    <section className="about" id="about">
        <div className="about__content">
            <AboutText />
            <Skills />
        </div>
    </section>
)

export default About