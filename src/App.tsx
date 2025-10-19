
import { ThemeProvider } from 'styled-components'
import EstiloGlobal, { Container } from './styles';
import Sidebar from './containers/Sidebar';
import Sobre from './containers/Sobre';
import Projetos from './containers/Projetos';
import temaLight from './themes/light';
import temaDark from './themes/dark';
import { useState } from 'react';


function App() {

    const [estaUsandoTemaDark, setEstaUsandoTemaDark] = useState(false);
    
    function trocarTema() {
        setEstaUsandoTemaDark(!estaUsandoTemaDark)
    }

    

  return (
    <ThemeProvider theme={estaUsandoTemaDark ? temaDark : temaLight}>
        <EstiloGlobal/>
        <Container>
            <Sidebar trocaTema={trocarTema} />
            <main>
                <Sobre/>
                <Projetos />
            </main>
        </Container>
    </ThemeProvider>
  );
}

export default App;
