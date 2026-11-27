
import { projetos } from "../dados";
import CardProjeto from "./CardProjeto";

function Projetos() {
  return (
    <section id="projetos" className="secao">
      <h2>Meus projetos</h2>

      <p>Conheça alguns dos trabalhos desenvolvidos durante minha formação.</p>

      <div className="grade">
        {projetos.map((projeto) => (
          <CardProjeto projeto={projeto} key={projeto.id} />
        ))}
      </div>
    </section>
  );
}

export default Projetos;
