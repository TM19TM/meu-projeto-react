import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import CartaoAluno from './CartaoAluno.jsx'
import ContadorPresencas from './ContadorPresencas.jsx'


const alunos = [
  { id: 1, nome: "Ana", curso: "Sistemas de Informação", matricula: "2026001", situacao: "Ativo" },
  { id: 2, nome: "Bruno", curso: "Ciência da Computação", matricula: "2026002", situacao: "Trancado" },
];

const alunosFiltrados = alunos.filter((aluno) => {
  if (filtroSituacao === "todos") return true;
  return aluno.situacao === "Ativo";
});



function App() {

  const [alunoSelecionadoId, setAlunoSelecionadoId] = useState(null);
  return (
    <div>
      <h1>Lista de Alunos</h1>
      {alunos.map((aluno) => (
        <CartaoAluno
          key={aluno.id}
          nome={aluno.nome}
          curso={aluno.curso}
          matricula={aluno.matricula}
          situacao={aluno.situacao}
        />
      ))}
    </div>
  );
}

export default App;