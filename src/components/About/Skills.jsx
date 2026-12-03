import { skillsIcons } from "./data/skillsIcons"

import "./styles/Skills.css"

const Skills = () => (
    <div id="habilidades" className="skills">
        <h2 className="skills__title">Habilidades<span className="title-accent">.</span></h2>

        <div className="skills__box">
            <div className="skills__icons">
                {skillsIcons.map(({id, Icon}) =>
                    <div key={id} className="skills__item">
                        <Icon />
                    </div>
                )}
            </div>
        </div>
    </div>
)

export default Skills