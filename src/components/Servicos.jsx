
import { servicos } from "../dados";

function Servicos() {
  return (
    <section id="servicos" className="secao">
      <h2>Serviços</h2>
      <div className="grade">
        {servicos.map((servico) => (
          <article className="card" key={servico.id}>
            <h3>{servico.nome}</h3>
            <p>{servico.descricao}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Servicos;
