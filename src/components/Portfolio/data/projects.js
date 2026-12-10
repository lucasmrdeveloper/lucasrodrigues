import jsdebug from "../../../assets/portfolio/js-debug.png"
import listaTarefa from "../../../assets/portfolio/lista-de-tarefas.png"

import Js from "../../../icons/Js"
import React from "../../../icons/React"
import Html from "../../../icons/Html"
import Css from "../../../icons/Css"

export const projects = [
    {
        id: "jsdebug",
        title: "JS Debug",
        description: "É uma aplicação para criar console.log personalizados de forma visual, facilitando a leitura e organização de logs durante o desenvolvimento em Javascript.",
        src: "jsdebug.png",
        stack: [React, Js, Html, Css],
        repository: "https://github.com/lucasmrdeveloper/JS-Debug",
        project: "https://js-debug.vercel.app/"
    },
    {
        id: "to-do",
        title: "Lista de Tarefas",
        description: "Este projeto é uma aplicação de gerenciamento de tarefas, oferecendo uma interface intuitiva e amigável para os usuários controlarem suas atividades diárias.",
        src: listaTarefa,
        stack: [Js, Html, Css],
        repository: "https://github.com/lucasmrdeveloper/to-do",
        project: "https://lucasmrdeveloper.github.io/to-do/"
    }
]