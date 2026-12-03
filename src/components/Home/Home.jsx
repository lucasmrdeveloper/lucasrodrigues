import "./Home.css"

const Home = () => (
    <section className="home">
        <div className="home__content">
            <h1 className="home__name">Lucas Rodrigues<span className="title-accent">.</span></h1>

            <h2 className="home__profession">Desenvolvedor Front-end | JavaScript | React | TypeScript</h2>

            <div className="home__actions">
                <a className="home__button" href="#projects">Ver projetos</a>
                <a className="home__button" href="#contacts">Contato</a>
            </div>
        </div>
    </section>
)

export default Home