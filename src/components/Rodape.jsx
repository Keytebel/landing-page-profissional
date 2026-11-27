
import { dados } from "../dados";

function Rodape() {
  return (
    <footer className="rodape">
      <p>
        © {new Date().getFullYear()} - {dados.nome}
      </p>
      <p>{dados.cidade}</p>
    </footer>
  );
}

export default Rodape;
