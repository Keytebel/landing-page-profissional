
import { contatos } from "../dados";

function Contato() {
  return (
    <section id="contato" className="secao">
      <h2>Entre em contato</h2>

      <p>Você pode conhecer mais sobre meu trabalho pelos links abaixo.</p>

      <div className="contatos">
        {contatos.map((contato) => (
          <a
            key={contato.id}
            href={contato.link}
            target={contato.nome === "E-mail" ? undefined : "_blank"}
            rel="noreferrer"
          >
            <strong>{contato.nome}</strong>
            <span>{contato.endereco}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Contato;
