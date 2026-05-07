import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const API_URL = "http://localhost:3001/api/tarefas";

function App() {
  const [nome, setNome] = useState("");
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarTarefas() {
    setCarregando(true);
    setErro("");

    try {
      const resposta = await fetch(API_URL);

      if (!resposta.ok) {
        throw new Error("Nao foi possivel carregar as tarefas.");
      }

      const dados = await resposta.json();
      setTarefas(dados);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  async function cadastrarTarefa(event) {
    event.preventDefault();
    const tarefa = nome.trim();

    if (!tarefa) {
      setErro("Digite o nome da tarefa.");
      return;
    }

    try {
      setErro("");
      const resposta = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ nome: tarefa })
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro || "Nao foi possivel cadastrar a tarefa.");
      }

      setNome("");
      setTarefas((tarefasAtuais) => [dados, ...tarefasAtuais]);
    } catch (error) {
      setErro(error.message);
    }
  }

  useEffect(() => {
    carregarTarefas();
  }, []);

  return (
    <main className="page">
      <section className="task-panel" aria-labelledby="titulo">
        <div className="header">
          <p>Sistema FullStack</p>
          <h1 id="titulo">Cadastro de Tarefas</h1>
        </div>

        <form className="task-form" onSubmit={cadastrarTarefa}>
          <label htmlFor="nome">Nome da tarefa</label>
          <div className="form-row">
            <input
              id="nome"
              value={nome}
              onChange={(event) => setNome(event.target.value)}
              placeholder="Ex.: Estudar React"
            />
            <button type="submit">Cadastrar</button>
          </div>
        </form>

        {erro && <p className="message error">{erro}</p>}

        <section className="task-list" aria-labelledby="lista-titulo">
          <h2 id="lista-titulo">Tarefas cadastradas</h2>

          {carregando ? (
            <p className="message">Carregando tarefas...</p>
          ) : tarefas.length === 0 ? (
            <p className="message">Nenhuma tarefa cadastrada ainda.</p>
          ) : (
            <ul>
              {tarefas.map((tarefa) => (
                <li key={tarefa.id}>{tarefa.nome}</li>
              ))}
            </ul>
          )}
        </section>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
