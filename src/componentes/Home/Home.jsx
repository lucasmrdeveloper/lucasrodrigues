import "./Home.css"

const Home = () => {
    return(
        <section className="home">
            <div className="home__content">
                <img className="home__image" src="/desenvolvedor.png" alt="Desenvolvedor"/>

                <h1 className="home__name">Lucas Rodrigues</h1>

                <h3 className="home__profession">Desenvolvedor Front-end | JavaScript | React | TypeScript</h3>

                <div className="home__actions">
                    <a className="home__button" href="#contatos">Ver projetos</a>
                    <a className="home__button" href="#contatos">Contato</a>
                </div>
            </div>
        </section>
    )
}

export default Home