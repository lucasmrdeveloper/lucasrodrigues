import "./styles/AboutText.css"

const AboutText = () => (
    <div id="about-text" className="about-text">
        <h2 className="about-text__title">Sobre mim<span className="title-accent">.</span></h2>

        <div className="about-text__content">
            <p className="about-text__paragraph">
                Sou desenvolvedor front-end focado na criação de sites, sistemas web e interfaces.
            </p>

            <p className="about-text__paragraph">
                Tenho experiência prática no desenvolvimento com React,
                Javascript, HTML, CSS e Wordpress.
            </p>

            <p className="about-text__paragraph">
                Atualmente, meu foco está no desenvolvimento de sistemas web mais completos, aprofundando meus conhecimentos em React, Javascript moderno e integrações com APIs.
            </p>
        </div>
    </div>
)

export default AboutText