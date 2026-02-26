import express from "express";
import { tarefas, criarTarefa } from "./dados.js";

const app = express();
const PORTA = 3000;

app.use(express.json());

// GET /tarefas - lista todas as tarefas
app.get('/tarefas', (req, res) => {
  return res.status(200).json(tarefas);
});

// POST /tarefas - cria uma nova tarefa
app.post('/tarefas', (req, res) => {
  const { titulo } = req.body;

  if (!titulo || typeof titulo !== 'string' || titulo.trim() === '') {
    return res.status(400).json({ erro: 'Título é obrigatório.' });
  }

  try {
    const nova = criarTarefa({ titulo });
    return res.status(201).json(nova);
  } catch (err) {
    return res.status(400).json({ erro: err.message });
  }
});

// Root route to show simple message
app.get('/', (req, res) => {
  res.status(200).json({ mensagem: 'API AV1 - Node + Express (use /tarefas)' });
});

app.listen(PORTA, () => {
  console.log(`Servidor rodando na porta ${PORTA} — http://localhost:${PORTA}`);
});
