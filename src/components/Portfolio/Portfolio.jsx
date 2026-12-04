import PortfolioProject from "./PortfolioProject"

import { projects } from "./data/projects"

import "./styles/Portfolio.css"

const Portfolio = () => (
    <section id="projects" className="portfolio">
        <div className="portfolio__content">
            <h2 className="portfolio__title">Portfólio<span className="title-accent">.</span></h2>

            <div className="portfolio__projects">
                {projects.map(({id, title, description, src, stack, repository, project}) =>
                    <PortfolioProject
                        key={id}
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