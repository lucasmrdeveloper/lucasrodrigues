import ContactLink from "./ContactLink"

import { contacts } from "./data/contacts"

import "./styles/Contacts.css"

const Contacts = () => (
    <section id="contacts" className="contacts">
        <div className="contacts__content">
            <h2 className="contacts__title">Contatos<span className="title-accent">.</span></h2>

            <div className="contacts__links">
                {contacts.map(({id, label, link, icon}) =>
                    <ContactLink
                        key={id}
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