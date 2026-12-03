const PortfolioProject = ({ title, description, src, stack, repository, project }) => (
    <div className="portfolio-projeto">
        <img className="portfolio-img" src={src} alt="Lista de tarefas"/>
    
        <div className="portfolio-sobre">
            <h1 className="portfolio-sobre-titulo">{title}</h1>

            <p className="portfolio-descricao">
                {description}
            </p>

            <div className="portfolio-links">
                <a className="portfolio-link" href={project}>Acessar Projeto</a>
                <a className="portfolio-link" href={repository}>Acessar Repositório</a>
            </div>

            <div className="portfolio-stack">
                <h3 className="portfolio-stack-titulo">Tecnologias Utilizadas</h3> 

                <div className="portfolio-stack-itens">
                    {stack.map((Icon, index) =>
                        <Icon key={index} />
                    )}
                </div>
            </div>
        </div>
    </div>
)


export default PortfolioProject