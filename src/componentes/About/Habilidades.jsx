import { skillsIcons } from "./data/skillsIcons"

import "./styles/habilidades.css"

const Habilidades = () => (
    <div id="habilidades"  className="habilidades">
        <h1 className="habilidades-titulo">Habilidades</h1>

        <div className="habilidades-box">
            <div className="habilidades-icones">
                {skillsIcons.map(({id, Icon}) =>
                    <div key={id} className="habilidade-tecnologia">
                        <Icon />
                    </div>
                )}
            </div>
        </div>
    </div>
)

export default Habilidades