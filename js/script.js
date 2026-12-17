

const formulario = document.querySelector("#form-atividade");
const disciplina = document.querySelector("#disciplina");
const atividade = document.querySelector("#atividade");
const data = document.querySelector("#data");
const prioridade = document.querySelector("#prioridade");

const lista = document.querySelector("#lista");
const busca = document.querySelector("#busca");
const filtroPrioridade = document.querySelector("#filtro-prioridade");

const contadorTotal = document.querySelector("#contador-total");
const contadorPendentes = document.querySelector("#contador-pendentes");
const contadorConcluidas = document.querySelector("#contador-concluidas");

const semResultados = document.querySelector("#sem-resultados");
const areaAlerta = document.querySelector("#area-alerta");

const modalElemento = document.querySelector("#modal-excluir");
const modalExcluir = new bootstrap.Modal(modalElemento);
const textoModal = document.querySelector("#texto-modal");
const confirmarExclusao = document.querySelector("#botao-confirmar-exclusao");




let atividades = [
  {
    id: 1,
    disciplina: "Desenvolvimento Web",
    atividade: "Finalizar projeto HTML e CSS",
    data: "2026-12-18",
    prioridade: "Alta",
    concluida: false
  },
  {
    id: 2,
    disciplina: "Engenharia de Software",
    atividade: "Estudar arquitetura de software",
    data: "2026-12-20",
    prioridade: "Média",
    concluida: false
  },
  {
    id: 3,
    disciplina: "Banco de Dados",
    atividade: "Revisar comandos SQL",
    data: "2026-12-15",
    prioridade: "Baixa",
    concluida: true
  }
];

let proximoId = 4;
let idParaExcluir = null;




function mostrarAlerta(mensagem, tipo) {
  areaAlerta.textContent = "";

  const alerta = document.createElement("div");
  alerta.className = `alert alert-${tipo}`;
  alerta.textContent = mensagem;

  areaAlerta.appendChild(alerta);
}




function validarFormulario() {
  let valido = true;

  const campos = [
    { campo: disciplina, erro: "erro-disciplina", nome: "Disciplina" },
    { campo: atividade, erro: "erro-atividade", nome: "Atividade" },
    { campo: data, erro: "erro-data", nome: "Data de entrega" },
    { campo: prioridade, erro: "erro-prioridade", nome: "Prioridade" }
  ];

  campos.forEach(item => {
    const mensagem = document.querySelector(`#${item.erro}`);

    mensagem.textContent = "";

    if (!item.campo.value.trim()) {
      mensagem.textContent = `${item.nome} é obrigatória.`;
      valido = false;
    } else if (
      item.campo.type === "text" &&
      item.campo.value.trim().length < 3
    ) {
      mensagem.textContent = "Digite pelo menos 3 caracteres.";
      valido = false;
    }
  });

  return valido;
}




formulario.addEventListener("submit", function(evento) {
  evento.preventDefault();

  if (!validarFormulario()) {
    areaAlerta.textContent = "";
    return;
  }

  const novaAtividade = {
    id: proximoId,
    disciplina: disciplina.value.trim(),
    atividade: atividade.value.trim(),
    data: data.value,
    prioridade: prioridade.value,
    concluida: false
  };

  atividades.push(novaAtividade);
  proximoId++;

  formulario.reset();

  document.querySelectorAll("#form-atividade small").forEach(erro => {
    erro.textContent = "";
  });

  mostrarAlerta("Atividade cadastrada com sucesso!", "success");

  atualizarPagina();
});




function criarCartao(item) {
  const coluna = document.createElement("div");
  coluna.className = "col-12 col-md-6 col-lg-4";

  const cartao = document.createElement("div");
  cartao.className = "card h-100";

  if (item.concluida) {
    cartao.classList.add("atividade-concluida");
  }

  const corpo = document.createElement("div");
  corpo.className = "card-body d-flex flex-column";

  const titulo = document.createElement("h5");
  titulo.className = "card-title";
  titulo.textContent = item.disciplina;

  const descricao = document.createElement("p");
  descricao.className = "card-text";
  descricao.textContent = item.atividade;

  if (item.concluida) {
    descricao.style.textDecoration = "line-through";
  }

  const dataEntrega = document.createElement("p");
  dataEntrega.className = "data-entrega";

  const dataFormatada = item.data.split("-").reverse().join("/");

  dataEntrega.textContent = `Entrega: ${dataFormatada}`;

  const etiqueta = document.createElement("span");
  etiqueta.className = "badge align-self-start mb-3";
  etiqueta.textContent = item.prioridade;

  if (item.prioridade === "Alta") {
    etiqueta.classList.add("prioridade-alta");
  } else if (item.prioridade === "Média") {
    etiqueta.classList.add("prioridade-media");
  } else {
    etiqueta.classList.add("prioridade-baixa");
  }

  const status = document.createElement("p");
  status.className = "status-atividade mt-auto";

  status.textContent = item.concluida
    ? "Atividade concluída"
    : "Atividade pendente";

  const botoes = document.createElement("div");
  botoes.className = "d-flex gap-2 mt-2";

  const botaoConcluir = document.createElement("button");
  botaoConcluir.type = "button";
  botaoConcluir.className = "btn btn-success btn-sm flex-grow-1";

  botaoConcluir.textContent = item.concluida
    ? "Reabrir"
    : "Concluir";

  botaoConcluir.addEventListener("click", function() {
    concluirAtividade(item.id);
  });

  const botaoExcluir = document.createElement("button");
  botaoExcluir.type = "button";
  botaoExcluir.className = "btn btn-outline-danger btn-sm";
  botaoExcluir.textContent = "Excluir";

  botaoExcluir.addEventListener("click", function() {
    abrirModal(item.id);
  });

  botoes.appendChild(botaoConcluir);
  botoes.appendChild(botaoExcluir);

  corpo.appendChild(titulo);
  corpo.appendChild(descricao);
  corpo.appendChild(dataEntrega);
  corpo.appendChild(etiqueta);
  corpo.appendChild(status);
  corpo.appendChild(botoes);

  cartao.appendChild(corpo);
  coluna.appendChild(cartao);

  return coluna;
}




function concluirAtividade(id) {
  const item = atividades.find(elemento => elemento.id === id);

  if (item) {
    item.concluida = !item.concluida;
    atualizarPagina();
  }
}




function abrirModal(id) {
  idParaExcluir = id;

  const item = atividades.find(elemento => elemento.id === id);

  textoModal.textContent =
    `Deseja realmente excluir "${item.atividade}"?`;

  modalExcluir.show();
}

confirmarExclusao.addEventListener("click", function() {
  if (idParaExcluir !== null) {
    atividades = atividades.filter(
      item => item.id !== idParaExcluir
    );

    idParaExcluir = null;

    modalExcluir.hide();

    mostrarAlerta("Atividade excluída com sucesso!", "success");

    atualizarPagina();
  }
});




function filtrarAtividades() {
  const texto = busca.value.trim().toLowerCase();
  const prioridadeSelecionada = filtroPrioridade.value;

  return atividades.filter(item => {
    const correspondeTexto =
      item.disciplina.toLowerCase().includes(texto) ||
      item.atividade.toLowerCase().includes(texto);

    const correspondePrioridade =
      prioridadeSelecionada === "" ||
      item.prioridade === prioridadeSelecionada;

    return correspondeTexto && correspondePrioridade;
  });
}

busca.addEventListener("input", atualizarPagina);

filtroPrioridade.addEventListener("change", atualizarPagina);




function atualizarContadores() {
  const total = atividades.length;

  const concluidas = atividades.filter(
    item => item.concluida
  ).length;

  const pendentes = total - concluidas;

  contadorTotal.textContent = total;
  contadorPendentes.textContent = pendentes;
  contadorConcluidas.textContent = concluidas;
}




function atualizarPagina() {
  lista.textContent = "";

  const resultado = filtrarAtividades();

  resultado.forEach(item => {
    lista.appendChild(criarCartao(item));
  });

  semResultados.classList.toggle(
    "d-none",
    resultado.length > 0
  );

  atualizarContadores();
}




atualizarPagina();
