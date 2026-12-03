import ContactLink from "./ContactLink"

import { contacts } from "./data/contacts"

import "./styles/Contacts.css"

const Contacts = () => (
    <section id="contacts" className="contatos-container">
        <div className="contatos-box">
            <h2 className="contatos-titulo">Contatos<span className="title-accent">.</span></h2>

            <div className="contatos-redes">
                {contacts.map(({label, link, icon}) =>
                    <ContactLink 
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