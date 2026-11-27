
import { dados } from "../dados";

function Cabecalho() {
  return (
    <header className="cabecalho">
      <a href="#inicio" className="logo">{dados.nomeCurto}</a>

      <nav>
        <a href="#inicio">Início</a>
        <a href="#sobre">Sobre</a>
        <a href="#servicos">Serviços</a>
        <a href="#habilidades">Habilidades</a>
        <a href="#projetos">Projetos</a>
        <a href="#trajetoria">Trajetória</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>
  );
}

export default Cabecalho;
