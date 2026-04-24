const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let tarefas = [];

app.get("/", (req, res) => {
  res.send("API Task Manager funcionando!");
});


app.get("/tasks", (req, res) => {
  res.status(200).json(tarefas);
});

app.get("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const tarefa = tarefas.find(t => t.id === id);

  if (!tarefa) {
    return res.status(404).json({ error: "Tarefa não encontrada" });
  }

  res.json(tarefa);
});


app.post("/tasks", (req, res) => {
  const { titulo } = req.body;

  if (!titulo || titulo.trim() === "") {
    return res.status(400).json({ error: "Título é obrigatório" });
  }

  const nova = {
    id: Date.now(),
    titulo,
    concluido: false,
    createdAt: new Date()
  };

  tarefas.push(nova);

  res.status(201).json(nova);
});

app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { titulo } = req.body;

  const index = tarefas.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Tarefa não encontrada" });
  }

  if (!titulo || titulo.trim() === "") {
    return res.status(400).json({ error: "Título inválido" });
  }

  tarefas[index].titulo = titulo;

  res.json({
    message: "Tarefa atualizada",
    tarefa: tarefas[index]
  });
});

app.patch("/tasks/:id/toggle", (req, res) => {
  const id = parseInt(req.params.id);

  const tarefa = tarefas.find(t => t.id === id);

  if (!tarefa) {
    return res.status(404).json({ error: "Tarefa não encontrada" });
  }

  tarefa.concluido = !tarefa.concluido;

  res.json({
    message: "Status atualizado",
    tarefa
  });
});


app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const existe = tarefas.some(t => t.id === id);

  if (!existe) {
    return res.status(404).json({ error: "Tarefa não encontrada" });
  }

  tarefas = tarefas.filter(t => t.id !== id);

  res.json({ message: "Tarefa removida" });
});


app.delete("/tasks", (req, res) => {
  tarefas = [];
  res.json({ message: "Todas tarefas foram removidas" });
});

app.listen(3002, () => {
  console.log("Servidor rodando:");
  console.log("http://localhost:3002");
});