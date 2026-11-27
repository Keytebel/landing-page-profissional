
import { dados } from "../dados";

function Inicio() {
  return (
    <section id="inicio" className="inicio">
      <div>
        <p className="subtitulo">Olá, seja bem-vindo(a)!</p>

        <h1>Eu sou {dados.nome}</h1>

        <h2>{dados.profissao}</h2>

        <p>{dados.fraseInicio}</p>

        <div className="botoes">
          <a href="#projetos" className="botao">Meus projetos</a>
          <a href="#contato" className="botao botao-secundario">
            Entre em contato
          </a>
        </div>
      </div>
    </section>
  );
}

export default Inicio;
