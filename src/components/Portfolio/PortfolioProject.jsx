const PortfolioProject = ({ title, description, src, stack, repository, project }) => (
    <div className="portfolio__project">
        <div className="portfolio__details">
            <h3 className="portfolio__project-title">{title}</h3>

            <p className="portfolio__description">
                {description}
            </p>

            <div className="portfolio__stack">
                <h3 className="portfolio__stack-title">Tecnologias Utilizadas</h3>

                <div className="portfolio__stack-items">
                    {stack.map((Icon, index) =>
                        <Icon key={index} />
                    )}
                </div>
            </div>

            <div className="portfolio__links">
                <a className="portfolio__link" href={project}>Acessar Projeto</a>
                <a className="portfolio__link" href={repository}>Acessar Repositório</a>
            </div>
        </div>
        
        <img className="portfolio__image" src={src} alt="Lista de tarefas"/>
    </div>
)


export default PortfolioProject