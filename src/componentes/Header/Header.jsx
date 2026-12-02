import Logo from "../../icons/Logo"

import { useRef, useState } from "react"

import imgAbrir from "../../assets/home/menu-rwd/abrir.svg"
import imgFechar from "../../assets/home/menu-rwd/fechar.svg"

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
    const btnAbrir = useRef(null)
 
    const abrir = () => {
        if (menu === false) {
            setMenu(true)
        }
        else {
            setMenu(false)
        }
    }

    return(
        <header className="header">
            <div className="header__content">
                <div className="header__brand">
                    <Logo />
                    <h3 className="header__name">Lucas Rodrigues</h3>

                </div>

                <img 
                    className="header__menu-toggle" 
                    src={menu === false ? imgAbrir : imgFechar}
                    alt="Botão abrir e fechar menu mobile" 
                    ref={btnAbrir}
                    onClick={abrir}
                    style={{
                        position: menu ? "fixed" : "static",
                        right: "50px"
                    }}
                />

                <nav className={menu ? "header__nav header__nav--open" : "header__nav"}>
                    <ul className="header__categories">
                        {categorias.map(({secao, href}) => 
                            <li className="header__item" key={href}>
                                <a className="header__link" href={href}>{secao}</a>
                            </li> 
                        )}
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Header