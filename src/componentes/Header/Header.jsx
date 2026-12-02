import Logo from "../../icons/Logo"

import { useRef, useState } from "react"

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
    const navRef = useRef(null)
    
    const handleCloseNav = () => navRef.current.classList.remove("header__nav--open")
    
    return (
        <header className="header">
            <div className="header__content">
                <div className="header__brand">
                    <Logo />
                    <h3 className="header__name">Lucas Rodrigues</h3>
                </div>

                <img 
                    className="header__menu-toggle" 
                    src={!menu ? imgAbrir : imgFechar}
                    alt="Botão abrir e fechar menu mobile" 
                    onClick={() => setMenu(!menu)}
                />

                <nav className={menu ? "header__nav header__nav--open" : "header__nav"} ref={navRef}>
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