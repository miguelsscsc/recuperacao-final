import express from "express";
import cors from "cors";
import { db, initializeDatabase } from "./database.js";

const app = express();
const port = process.env.PORT || 3001;

initializeDatabase();

app.use(cors());
app.use(express.json());

app.get("/api/tarefas", (req, res) => {
  db.all("SELECT id, nome, criada_em FROM tarefas ORDER BY id DESC", [], (error, rows) => {
    if (error) {
      return res.status(500).json({ erro: "Erro ao listar tarefas." });
    }

    return res.json(rows);
  });
});

app.post("/api/tarefas", (req, res) => {
  const nome = String(req.body.nome || "").trim();

  if (!nome) {
    return res.status(400).json({ erro: "Informe o nome da tarefa." });
  }

  db.run("INSERT INTO tarefas (nome) VALUES (?)", [nome], function insertTask(error) {
    if (error) {
      return res.status(500).json({ erro: "Erro ao cadastrar tarefa." });
    }

    return res.status(201).json({
      id: this.lastID,
      nome
    });
  });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`API de tarefas rodando em http://localhost:${port}`);
});
