const ContatoSocial = ({ label, link, icon: Icon }) => (
    <div className="contact-link">
        <a className="contact-link__action" href={link}>
            <Icon />

            <h2 className="contact-link__title">{label}</h2>
        </a>
    </div>
)

export default ContatoSocial
