import ContatoSocial from "./ContatoSocial"

import { contacts } from "./data/contacts"

import "../../styles/layout/contatos.css"

const Contacts = () => (
    <section id="contatos" className="contatos-container">
        <div className="contatos-box">
            <h1 className="contatos-titulo">Contatos</h1>

            <div className="contatos-redes">
                {contacts.map(({label, link, icon}) =>
                    <ContatoSocial 
                        label={label}
                        link={link}
                        icon={icon}
                    /> 
                )}
            </div>
        </div>
    </section>
)

export default Contacts