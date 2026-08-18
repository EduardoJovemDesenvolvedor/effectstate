import { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';


function App() {

 
    const [tarefas, setTarefas] = useState([]);
    const [texto, setTexto] = useState('');

    // useEffect: Executa toda vez que a lista de tarefas se modificar
    useEffect(() => {
      document.title = `Tarefas (${tarefas.length})`
    }, [tarefas]);

    // Função para adicionar tarefas...
    const adicionar = () => {
      if (texto === '') return;
      setTarefas([...tarefas, texto]);
      setTexto('');
    };

    // Função para remover tarefa...
    const remover = (index) => {
      setTarefas(tarefas.filter((_, i) => i !== index));
    }


    return (
      <>
        <div>
          <h2>Gerenciador de Tarefas</h2>
          <p>Total de Tarefas: {tarefas.length}</p>
        </div>

        <div>
          <input type="text" placeholder='Digite uma Tarefa...' value={texto} onChange={(e) => setTexto(e.target.value)} />
          <button type="button" onClick={adicionar}>Adicionar</button>
        </div>

        <ul>
          {
            tarefas.map((item, index) => {
              <li>
                {item}
                <button type='button' onClick={() => remover(index)}></button>
              </li>
            })
          }
        </ul>
      </>
    )
  } // Fechamento da const Cadastro


export default App;
