import { useState } from "react"

import Logo from "../../icons/Logo"
import OpenMenu from "./assets/openMenu.svg"
import CloseMenu from "./assets/closeMenu.svg"

import "./Header.css"

const categories = [
    {id: "about", section: "Sobre", href: "#about"},
    {id: "projects", section: "Projetos", href: "#projects"},
    {id: "contacts", section: "Contatos", href: "#contacts"}
]

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    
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
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <img src={isMenuOpen ? CloseMenu : OpenMenu} />
                </button>

                <nav className={isMenuOpen ? "header__nav header__nav--open" : "header__nav"}>
                    <ul className="header__categories">
                        {categories.map(({id, section, href}) => 
                            <li className="header__item" key={id}>
                                <a 
                                    className="header__link" 
                                    onClick={() => setIsMenuOpen(false)}
                                    href={href}
                                >
                                    {section}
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