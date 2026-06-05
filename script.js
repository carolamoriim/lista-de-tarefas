// Seletores
const buttonAdd = document.getElementById("btn-adicionar");
const input = document.getElementById("input-tarefa");
const list = document.getElementById("lista-tarefas");
const counter = document.getElementById("contador");
const filter = document.querySelectorAll(".filtro");

let tarefas = [];

// Limpa a lista e redesenha todas as tarefas.
function render() {
  list.innerHTML = "";

  let tarefasVisiveis = [];

  switch (state) {
    case "todas":
      tarefasVisiveis = tarefas;
      break;
    case "pendentes":
      tarefasVisiveis = tarefas.filter((tarefa) => tarefa.concluida === false);
      break;
    case "concluidas":
      tarefasVisiveis = tarefas.filter((tarefa) => tarefa.concluida === true);
      break;
    default:
  }

  // Percorre cada tarefa e cria a li para cada uma.
  tarefasVisiveis.forEach((element) => {
    const li = document.createElement("li");
    const textTask = document.createElement("span");

    if (element.concluida) {
      textTask.style.textDecoration = "line-through";
      li.classList.add("btn-complete");
    }

    textTask.innerText = element.texto;
    list.appendChild(li);

    // Cria o botão de concluir e remover a tarefa.
    const divButtons = document.createElement("div");

    const buttonRemove = document.createElement("button");
    buttonRemove.textContent = "Remover";
    buttonRemove.classList.add("remove", "btn-list");

    const buttonComplete = document.createElement("button");
    buttonComplete.textContent = "Concluir";
    buttonComplete.classList.add("concluir", "btn-list");

    divButtons.appendChild(buttonComplete);
    divButtons.appendChild(buttonRemove);

    li.appendChild(textTask);
    li.appendChild(divButtons);

    buttonRemove.addEventListener("click", () => buttonRemoved(element.id));
    buttonComplete.addEventListener("click", () => taskCompleted(element.id));
  });

  // Adiciona o contador de tarefas pendentes.
  const pendentes = tarefas.filter((t) => t.concluida === false);
  counter.innerText = `${pendentes.length} tarefas pendentes`;
}

// Conclui a tarefa.
function taskCompleted(id) {
  const tarefa = tarefas.find((tarefa) => tarefa.id === id);
  tarefa.concluida = true;

  localStorage.setItem("tasks", JSON.stringify(tarefas));

  render();
}

// Remove a tarefa da lista.
function buttonRemoved(id) {
  tarefas = tarefas.filter((tarefa) => tarefa.id !== id);
  localStorage.setItem("tasks", JSON.stringify(tarefas));

  render();
}

// Função de adicionar
buttonAdd.addEventListener("click", (e) => {
  tarefas.push({ id: Math.random(), texto: input.value, concluida: false });

  localStorage.setItem("tasks", JSON.stringify(tarefas));
  input.value = "";
  render();
});

// Seta o state com o filtro
let state = "todas";

filter.forEach((botao, _, parent) => {
  botao.addEventListener("click", () => {
    parent.forEach((botao) => {
      botao.classList.remove("btn-selectd");
    });

    state = botao.dataset.filtro;

    if (state === botao.dataset.filtro) {
      botao.classList.toggle("btn-selectd");
    }

    render();
  });
});

// Preencher tarefas com dados do local storage
function populateTasks() {
  const localStorageTasks = localStorage.getItem("tasks");
  const tasksJson = JSON.parse(localStorageTasks);

  tarefas = tasksJson;

  render();
}

populateTasks();

const progress = document.getElementById(`progress`);
const homework = document.getElementById(`homework`);

const tasksHomeWork = tarefas.map((tarefa) => tarefa.category === `homework`);

console.log({ tarefas, tasksHomeWork });

const tasksHomeWorkCompleted = tarefas.map(
  (tarefa) => tarefa.category === `homework` && tarefa.concluida === true,
);

const tasksLenght = tasksHomeWork.lenght;
const tasksCompletedLenght = tasksHomeWorkCompleted.lenght;

const percent = (tasksCompletedLenght * 100) / tasksLenght;

console.log(percent);
homework.innerText = `${!isNaN(percent) ? percent.toFixed(2) : 0}/100%`;

progress.style.width = `${percent}%`;
