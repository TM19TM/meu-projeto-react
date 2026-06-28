import { useState } from "react";

function CartaoAluno(props) {
  const [presencas, setPresencas] = useState(0);

  function adicionarPresenca() {
    setPresencas(presencas + 1);
  }

  return (
    <div>
      <h2>Nome: {props.nome}</h2>
      <p>Curso: {props.curso}</p>
      <p>Matrícula: {props.matricula}</p>
      <p>Situação: {props.situacao}</p>
      <p>Presenças: {presencas}</p>
      <button onClick={adicionarPresenca}>Adicionar presença</button>
    </div>
  );
}

export default CartaoAluno;