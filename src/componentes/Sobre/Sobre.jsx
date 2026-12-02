import SobreTexto from "./SobreTexto"
import Habilidades from "../Habilidades/Habilidades"

const Sobre = () => {
    return (
        <>
            <section className="info-container" id="informacoes">
                <div className="info-box" >
                    <SobreTexto />
                    <Habilidades />
                </div>   
            </section>
        </>
    )
}

export default Sobre