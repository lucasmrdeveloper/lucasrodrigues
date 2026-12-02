import { useState } from "react"

import Logo from "../../icons/Logo"
import imgAbrir from "./assets/abrir.svg"
import imgFechar from "./assets/fechar.svg"

import "../../styles/layout/header.css"

const categorias = [
    {
        secao: "Sobre",
        href: "#informacoes"
    },
    {
        secao: "Habilidades",
        href: "#informacoes"
    },
    {
        secao: "Projetos",
        href: "#portfolio"
    },
    {
        secao: "Contatos",
        href: "#contatos"
    }
]


const Header = () => {
    const [menu, setMenu] = useState(false)
    
    const handleCloseNav = () => setMenu(false)
    
    return (
        <header className="header">
            <div className="header__content">
                <div className="header__brand">
                    <Logo />
                    <h3 className="header__name">Lucas Rodrigues</h3>
                </div>

                <button
                    className="header__menu-toggle" 
                    type="button"
                    alt="Botão abrir e fechar menu mobile" 
                    onClick={() => setMenu(!menu)}
                >
                    <img src={!menu ? imgAbrir : imgFechar} />
                </button>

                <nav className={menu ? "header__nav header__nav--open" : "header__nav"}>
                    <ul className="header__categories">
                        {categorias.map(({secao, href}) => 
                            <li className="header__item" key={href}>
                                <a 
                                    className="header__link" 
                                    onClick={() => handleCloseNav()}
                                    href={href}
                                >
                                    {secao}
                                </a>
                            </li> 
                        )}
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Header