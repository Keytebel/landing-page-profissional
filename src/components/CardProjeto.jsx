
function CardProjeto({ projeto }) {
  return (
    <article className="card projeto-card">
      <img
        src={projeto.imagem}
        alt={`Imagem ilustrativa do projeto ${projeto.nome}`}
      />

      <h3>{projeto.nome}</h3>
      <p>{projeto.descricao}</p>

      <p>
        <strong>Tecnologias:</strong>{" "}
        {projeto.tecnologias.join(", ")}
      </p>

      {projeto.github && (
        <a href={projeto.github} target="_blank" rel="noreferrer">
          Código no GitHub
        </a>
      )}

      {projeto.online && (
        <a href={projeto.online} target="_blank" rel="noreferrer">
          Ver projeto online
        </a>
      )}
    </article>
  );
}

export default CardProjeto;
