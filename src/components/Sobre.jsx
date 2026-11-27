
import { dados } from "../dados";

function Sobre() {
  return (
    <section id="sobre" className="secao">
      <h2>Sobre mim</h2>
      <p>{dados.sobre}</p>
      <p><strong>Formação:</strong> {dados.campus}</p>
      <p><strong>Objetivo:</strong> {dados.objetivo}</p>
    </section>
  );
}

export default Sobre;
