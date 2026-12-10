import "./styles/AboutText.css"

const AboutText = () => (
    <div id="about-text" className="about-text">
        <h2 className="about-text__title">Sobre mim<span className="title-accent">.</span></h2>

        <div className="about-text__content">
            <p className="about-text__paragraph">
                Sou desenvolvedor front-end com foco em JavaScript, React e TypeScript.
            </p>

            <p className="about-text__paragraph">
                Ao longo da minha trajetória, atuei na construção, implementação e manutenção de projetos web.
            </p>

            <p className="about-text__paragraph">
                Atualmente, tenho aprofundado meus conhecimentos no consumo e integração de APIs REST e arquitetura front-end.
            </p>
        </div>
    </div>
)

export default AboutText