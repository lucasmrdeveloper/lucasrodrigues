import Html from "../../icons/Habilidades/Html"
import Css from "../../icons/Habilidades/Css"
import React from "../../icons/Habilidades/React"
import Js from "../../icons/Habilidades/Js"
import Tailwind from "../../icons/Habilidades/Tailwind"
import Sass from "../../icons/Habilidades/Sass"
import Git from "../../icons/Habilidades/Git"
import Wordpress from "../../icons/Habilidades/Wordpress"

import "./styles/habilidades.css"

const skillsIcons = [
    {id: "html", icon: <Html />},
    {id: "css", icon: <Css />},
    {id: "javascript", icon: <Js />},
    {id: "react", icon: <React />},
    {id: "tailwind", icon: <Tailwind />},
    {id: "sass", icon: <Sass />},
    {id: "git", icon: <Git />},
    {id: "wordpress", icon: <Wordpress />},
]

const Habilidades = () => (
    <div id="habilidades"  className="habilidades">
        <h1 className="habilidades-titulo">Habilidades</h1>

        <div className="habilidades-box">
            <div className="habilidades-icones">
                {skillsIcons.map(({id, icon}) =>
                    <div key={id} className="habilidade-tecnologia">{icon}</div>
                )}
            </div>
        </div>
    </div>
)

export default Habilidades