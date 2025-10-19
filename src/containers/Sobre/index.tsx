import Paragrafo from "../../components/Paragrafo"
import Titulo from "../../components/Titulo"
import { GithubSecao } from "./styles"

const Sobre = () => (
    <section>
        <Titulo fontSize={16}>Sobre Mim</Titulo>
        <Paragrafo tipo="principal">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eaque 
            facilis earum ut nisi quia odio, sequi eius? Similique sint suscipit 
            velit, odio id, iusto natus expedita porro, repellendus quod deserunt.
        </Paragrafo>

        <GithubSecao>
            <img src="https://github-readme-stats.vercel.app/api?username=DiperPines2&show_icons=true&theme=dracula&include_all_commits=true&count_private=true" alt="GitHub Stats" title="GitHub Stats"/>
            <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=DiperPines2&layout=compact&langs_count=7&theme=dracula" alt="Most Used Languages" title="Most Used Languages"/>
        </GithubSecao>
    </section>
)

export default Sobre