
import { habilidades } from "../dados";

function Habilidades() {
  return (
    <section id="habilidades" className="secao">
      <h2>Minhas habilidades</h2>

      <div className="grade">
        {habilidades.map((grupo) => (
          <article className="card" key={grupo.id}>
            <h3>{grupo.grupo}</h3>

            <ul>
              {grupo.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Habilidades;
