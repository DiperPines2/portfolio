import Avatar from "../../components/Avatar"
import Paragrafo from "../../components/Paragrafo"
import Titulo from "../../components/Titulo"
import { BotaoTema, Descricao, SidebarContainer } from "./styles"

type Props = {
    trocaTema: () => void
}

const Sidebar = (props: Props) => (
    <aside>
        <SidebarContainer>
            <Avatar />
            <Titulo fontSize={20}>Wander</Titulo> {/*dentro de 'Titulo' temos o Children*/}
            <Paragrafo tipo="secundario" fontSize={16} >DiperPines2</Paragrafo>
            <Descricao tipo="principal" fontSize={12}>Engenheiro Front-end</Descricao>
            <BotaoTema onClick={props.trocaTema}>Trocar Tema</BotaoTema>
        </SidebarContainer>
    </aside>
)

export default Sidebar