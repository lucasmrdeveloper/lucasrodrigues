import { useState } from "react"

import Logo from "../../icons/Logo"
import OpenMenu from "./assets/openMenu.svg"
import CloseMenu from "./assets/closeMenu.svg"

import "../../styles/layout/header.css"

const categories = [
    {id: "sobre", secao: "Sobre", href: "#sobre"},
    {id: "habilidades", secao: "Habilidades", href: "#informacoes"},
    {id: "projetos", secao: "Projetos", href: "#portfolio"},
    {id: "contatos", secao: "Contatos", href: "#contatos"}
]

const Header = () => {
    const [menu, setMenu] = useState(false)
    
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
                    <img src={!menu ? OpenMenu : CloseMenu} />
                </button>

                <nav className={menu ? "header__nav header__nav--open" : "header__nav"}>
                    <ul className="header__categories">
                        {categories.map(({id, secao, href}) => 
                            <li className="header__item" key={id}>
                                <a 
                                    className="header__link" 
                                    onClick={() => setMenu(false)}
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