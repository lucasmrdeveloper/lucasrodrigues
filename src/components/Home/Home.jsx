import "./Home.css"

const Home = () => (
    <section className="home">
        <div className="home__content">
            <h1 className="home__name">Lucas Rodrigues</h1>

            <h3 className="home__profession">Desenvolvedor Front-end | JavaScript | React | TypeScript</h3>

            <div className="home__actions">
                <a className="home__button" href="#contatos">Ver projetos</a>
                <a className="home__button" href="#contatos">Contato</a>
            </div>
        </div>
    </section>
)

export default Home