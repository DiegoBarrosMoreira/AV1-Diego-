// Dados em memória - array de tarefas
export const tarefas = [
  { id: 1, titulo: "Estudar Node", concluida: false },
  { id: 2, titulo: "Fazer telas no Figma", concluida: true }
];

export function criarTarefa({ titulo }) {
  const trimmed = typeof titulo === 'string' ? titulo.trim() : '';
  if (!trimmed) {
    throw new Error('Título é obrigatório.');
  }

  const proximoId = tarefas.length > 0 ? Math.max(...tarefas.map(t => t.id)) + 1 : 1;
  const nova = { id: proximoId, titulo: trimmed, concluida: false };
  tarefas.push(nova);
  return nova;
}
