import { useState } from "react";

function ContadorPresencas() {
  const [presencas, setPresencas] = useState(0);

  function adicionar() {
    setPresencas(presencas + 1);
  }

  function zerar() {
    setPresencas(0);
  }

  return (
    <div>
      <h2>Presenças registradas: {presencas}</h2>
      <button onClick={adicionar}>Adicionar presença</button>
      <button onClick={zerar}>Zerar</button>
    </div>
  );
}

export default ContadorPresencas;