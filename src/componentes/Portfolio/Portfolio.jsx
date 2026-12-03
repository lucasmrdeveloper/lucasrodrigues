import PortfolioProjeto from "./PortfolioProjeto"

import { projects } from "./data/projects"

import "../../styles/layout/portfolio.css"

const Portfolio = () => (
    <section id="portfolio" className="portfolio-container">
        <div className="portfolio-box">
            <h1 className="portfolio-titulo">Portfólio</h1>

            <div className="portfolio-projetos">
                {projects.map(({title, description, src, stack, repository, project}) =>
                    <PortfolioProjeto 
                        title={title}
                        description={description}
                        src={src}
                        stack={stack}
                        repository={repository}
                        project={project}
                    />
                )}
            </div>
        </div>
    </section>
)

export default Portfolio