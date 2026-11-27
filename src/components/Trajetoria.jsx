
import { trajetoria } from "../dados";

function Trajetoria() {
  return (
    <section id="trajetoria" className="secao">
      <h2>Minha trajetória</h2>

      <div className="linha-tempo">
        {trajetoria.map((item) => (
          <article className="marco" key={item.id}>
            <h3>{item.titulo}</h3>
            <p>{item.descricao}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Trajetoria;
