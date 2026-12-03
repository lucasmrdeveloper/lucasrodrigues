const ContatoSocial = ({ label, link, icon: Icon }) => (
    <div className="contato-rede">
        <a className="contato-rede-link" href={link}>
            <Icon />

            <h2 className="contato-rede-subtitulo">{label}</h2>
        </a>
    </div>
)

export default ContatoSocial
