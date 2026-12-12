// =========================================================
// FUNÇÕES DE CÁLCULO (Reaproveitadas das etapas anteriores)
// =========================================================

function calcularDesconto(precoOriginal, percentualDesconto) {
  const valorEconomizado = precoOriginal * (percentualDesconto / 100);
  const precoFinal = precoOriginal - valorEconomizado;
  return precoFinal;
}

function calcularValorParcela(valorTotal, quantidadeParcelas) {
  return valorTotal / quantidadeParcelas;
}

function simularInvestimento(valorInicial, aporteMensal, taxaMensal, meses) {
  let saldo = valorInicial;

  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo * (1 + taxaMensal / 100) + aporteMensal;
  }

  return saldo;
}

function calcularTotalDespesas(listaDespesas) {
  let total = 0;

  listaDespesas.forEach(function (despesa) {
    total += despesa.valor;
  });

  return total;
}

function calcularValorPorPessoa(totalDespesas, quantidadePessoas) {
  return totalDespesas / quantidadePessoas;
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// =========================================================
// ESTADO DA APLICAÇÃO (Coleção de despesas)
// =========================================================

let despesas = [];
let proximoIdDespesa = 1;

// =========================================================
// SELEÇÃO DE ELEMENTOS DO DOM
// =========================================================

// 1. Calculadora de Descontos
const formDesconto = document.getElementById("form-desconto");
const inputPrecoOriginal = document.getElementById("preco-original");
const inputPercentualDesconto = document.getElementById("percentual-desconto");
const erroDesconto = document.getElementById("erro-desconto");
const resPrecoOriginal = document.getElementById("res-preco-original");
const resPercentualDesconto = document.getElementById("res-percentual-desconto");
const resValorEconomizado = document.getElementById("res-valor-economizado");
const resPrecoFinal = document.getElementById("res-preco-final");

// 2. Calculadora de Parcelas
const formParcelas = document.getElementById("form-parcelas");
const inputValorTotal = document.getElementById("valor-total-compra");
const inputQuantidadeParcelas = document.getElementById("quantidade-parcelas");
const erroParcelas = document.getElementById("erro-parcelas");
const resValorTotal = document.getElementById("res-valor-total");
const resQtdParcelas = document.getElementById("res-qtd-parcelas");
const resValorParcela = document.getElementById("res-valor-parcela");

// 3. Simulador de Investimentos
const formInvestimentos = document.getElementById("form-investimentos");
const inputValorInicial = document.getElementById("valor-inicial");
const inputAporteMensal = document.getElementById("aporte-mensal");
const inputTaxaMensal = document.getElementById("taxa-mensal");
const inputPeriodoMeses = document.getElementById("periodo-meses");
const erroInvestimentos = document.getElementById("erro-investimentos");
const resTotalInvestido = document.getElementById("res-total-investido");
const resRendimentoObtido = document.getElementById("res-rendimento-obtido");
const resSaldoFinal = document.getElementById("res-saldo-final");

// 4. Divisor de Despesas
const formAdicionarDespesa = document.getElementById("form-adicionar-despesa");
const inputDescricaoDespesa = document.getElementById("descricao-despesa");
const inputValorDespesa = document.getElementById("valor-despesa");
const formDividirDespesas = document.getElementById("form-dividir-despesas");
const inputQuantidadePessoas = document.getElementById("quantidade-pessoas");
const btnLimparDespesas = document.getElementById("limpar-despesas");
const listaDespesasElemento = document.getElementById("lista-despesas");
const erroDespesas = document.getElementById("erro-despesas");
const resTotalDespesas = document.getElementById("res-total-despesas");
const resQtdPessoas = document.getElementById("res-qtd-pessoas");
const resValorPorPessoa = document.getElementById("res-valor-por-pessoa");

// =========================================================
// 1. CALCULADORA DE DESCONTOS (Evento submit e reset)
// =========================================================

formDesconto.addEventListener("submit", function (evento) {
  evento.preventDefault();
  erroDesconto.textContent = "";

  const precoOriginal = Number(inputPrecoOriginal.value);
  const percentualDesconto = Number(inputPercentualDesconto.value);

  if (
    inputPrecoOriginal.value.trim() === "" ||
    inputPercentualDesconto.value.trim() === "" ||
    Number.isNaN(precoOriginal) ||
    precoOriginal <= 0 ||
    Number.isNaN(percentualDesconto) ||
    percentualDesconto < 0 ||
    percentualDesconto > 100
  ) {
    erroDesconto.textContent = "Informe um preço maior que R$ 0,00 e um desconto entre 0% e 100%.";
    return;
  }

  const precoFinal = calcularDesconto(precoOriginal, percentualDesconto);
  const valorEconomizado = precoOriginal - precoFinal;

  resPrecoOriginal.textContent = formatarMoeda(precoOriginal);
  resPercentualDesconto.textContent = percentualDesconto.toFixed(1) + "%";
  resValorEconomizado.textContent = formatarMoeda(valorEconomizado);
  resPrecoFinal.textContent = formatarMoeda(precoFinal);
});

formDesconto.addEventListener("reset", function () {
  erroDesconto.textContent = "";
  resPrecoOriginal.textContent = "—";
  resPercentualDesconto.textContent = "—";
  resValorEconomizado.textContent = "—";
  resPrecoFinal.textContent = "—";
});

// =========================================================
// 2. CALCULADORA DE PARCELAS (Evento submit e reset)
// =========================================================

formParcelas.addEventListener("submit", function (evento) {
  evento.preventDefault();
  erroParcelas.textContent = "";

  const valorTotal = Number(inputValorTotal.value);
  const quantidadeParcelas = Number(inputQuantidadeParcelas.value);

  if (
    inputValorTotal.value.trim() === "" ||
    Number.isNaN(valorTotal) ||
    valorTotal <= 0
  ) {
    erroParcelas.textContent = "Informe um valor total maior que R$ 0,00.";
    return;
  }

  if (
    inputQuantidadeParcelas.value.trim() === "" ||
    Number.isNaN(quantidadeParcelas) ||
    quantidadeParcelas <= 0 ||
    !Number.isInteger(quantidadeParcelas)
  ) {
    erroParcelas.textContent = "Informe uma quantidade de parcelas inteira maior que zero.";
    return;
  }

  const valorParcela = calcularValorParcela(valorTotal, quantidadeParcelas);

  resValorTotal.textContent = formatarMoeda(valorTotal);
  resQtdParcelas.textContent = quantidadeParcelas + "x sem juros";
  resValorParcela.textContent = formatarMoeda(valorParcela);
});

formParcelas.addEventListener("reset", function () {
  erroParcelas.textContent = "";
  resValorTotal.textContent = "—";
  resQtdParcelas.textContent = "—";
  resValorParcela.textContent = "—";
});

// =========================================================
// 3. SIMULADOR DE INVESTIMENTOS (Evento submit e reset)
// =========================================================

formInvestimentos.addEventListener("submit", function (evento) {
  evento.preventDefault();
  erroInvestimentos.textContent = "";

  const valorInicial = Number(inputValorInicial.value);
  const aporteMensal = Number(inputAporteMensal.value);
  const taxaMensal = Number(inputTaxaMensal.value);
  const meses = Number(inputPeriodoMeses.value);

  if (
    inputValorInicial.value.trim() === "" ||
    inputAporteMensal.value.trim() === "" ||
    inputTaxaMensal.value.trim() === "" ||
    inputPeriodoMeses.value.trim() === "" ||
    Number.isNaN(valorInicial) ||
    valorInicial < 0 ||
    Number.isNaN(aporteMensal) ||
    aporteMensal < 0 ||
    Number.isNaN(taxaMensal) ||
    taxaMensal < 0 ||
    Number.isNaN(meses) ||
    meses <= 0 ||
    !Number.isInteger(meses)
  ) {
    erroInvestimentos.textContent =
      "Preencha valores válidos: inicial, aporte e taxa não podem ser negativos, e os meses devem ser um inteiro maior que zero.";
    return;
  }

  const saldoFinal = simularInvestimento(valorInicial, aporteMensal, taxaMensal, meses);
  const totalInvestido = valorInicial + aporteMensal * meses;
  const rendimentoObtido = saldoFinal - totalInvestido;

  resTotalInvestido.textContent = formatarMoeda(totalInvestido);
  resRendimentoObtido.textContent = formatarMoeda(rendimentoObtido);
  resSaldoFinal.textContent = formatarMoeda(saldoFinal);
});

formInvestimentos.addEventListener("reset", function () {
  erroInvestimentos.textContent = "";
  resTotalInvestido.textContent = "—";
  resRendimentoObtido.textContent = "—";
  resSaldoFinal.textContent = "—";
});

// =========================================================
// 4. DIVISOR DE DESPESAS (Lista dinâmica, remoção e cálculo)
// =========================================================

function removerDespesa(idDespesa) {
  despesas = despesas.filter(function (item) {
    return item.id !== idDespesa;
  });
  erroDespesas.textContent = "";
  renderizarDespesas();
  atualizarResumoDespesas();
}

function renderizarDespesas() {
  listaDespesasElemento.innerHTML = "";

  if (despesas.length === 0) {
    const itemVazio = document.createElement("li");
    itemVazio.className = "lista-vazia";
    itemVazio.textContent = "Nenhuma despesa adicionada ainda.";
    listaDespesasElemento.appendChild(itemVazio);
    return;
  }

  despesas.forEach(function (despesa) {
    const li = document.createElement("li");
    li.className = "item-despesa";

    const infoSpan = document.createElement("span");
    infoSpan.className = "item-despesa-info";

    const descricaoSpan = document.createElement("span");
    descricaoSpan.textContent = despesa.descricao;

    const valorStrong = document.createElement("strong");
    valorStrong.textContent = formatarMoeda(despesa.valor);

    infoSpan.appendChild(descricaoSpan);
    infoSpan.appendChild(valorStrong);

    const btnRemover = document.createElement("button");
    btnRemover.type = "button";
    btnRemover.className = "btn-remover";
    btnRemover.textContent = "Remover";
    btnRemover.setAttribute("aria-label", "Remover despesa " + despesa.descricao);

    btnRemover.addEventListener("click", function () {
      removerDespesa(despesa.id);
    });

    li.appendChild(infoSpan);
    li.appendChild(btnRemover);
    listaDespesasElemento.appendChild(li);
  });
}

function atualizarResumoDespesas() {
  const total = calcularTotalDespesas(despesas);
  const quantidadePessoas = Number(inputQuantidadePessoas.value);

  resTotalDespesas.textContent = formatarMoeda(total);

  if (
    inputQuantidadePessoas.value.trim() === "" ||
    Number.isNaN(quantidadePessoas) ||
    quantidadePessoas <= 0 ||
    !Number.isInteger(quantidadePessoas)
  ) {
    resQtdPessoas.textContent = "—";
    resValorPorPessoa.textContent = "—";
    return;
  }

  resQtdPessoas.textContent = String(quantidadePessoas);

  if (despesas.length === 0) {
    resValorPorPessoa.textContent = formatarMoeda(0);
    return;
  }

  const porPessoa = calcularValorPorPessoa(total, quantidadePessoas);
  resValorPorPessoa.textContent = formatarMoeda(porPessoa);
}

formAdicionarDespesa.addEventListener("submit", function (evento) {
  evento.preventDefault();
  erroDespesas.textContent = "";

  const descricao = inputDescricaoDespesa.value.trim();
  const valor = Number(inputValorDespesa.value);

  if (descricao === "") {
    erroDespesas.textContent = "Informe uma descrição para a despesa.";
    inputDescricaoDespesa.focus();
    return;
  }

  if (inputValorDespesa.value.trim() === "" || Number.isNaN(valor) || valor <= 0) {
    erroDespesas.textContent = "Informe um valor maior que R$ 0,00 para a despesa.";
    inputValorDespesa.focus();
    return;
  }

  const novaDespesa = {
    id: proximoIdDespesa++,
    descricao: descricao,
    valor: valor
  };

  despesas.push(novaDespesa);
  formAdicionarDespesa.reset();
  inputDescricaoDespesa.focus();

  renderizarDespesas();
  atualizarResumoDespesas();
});

formDividirDespesas.addEventListener("submit", function (evento) {
  evento.preventDefault();
  erroDespesas.textContent = "";

  const quantidadePessoas = Number(inputQuantidadePessoas.value);

  if (
    inputQuantidadePessoas.value.trim() === "" ||
    Number.isNaN(quantidadePessoas) ||
    quantidadePessoas <= 0 ||
    !Number.isInteger(quantidadePessoas)
  ) {
    erroDespesas.textContent = "Informe uma quantidade de pessoas inteira maior que zero.";
    atualizarResumoDespesas();
    return;
  }

  if (despesas.length === 0) {
    erroDespesas.textContent = "Adicione pelo menos uma despesa antes de dividir.";
    atualizarResumoDespesas();
    return;
  }

  atualizarResumoDespesas();
});

inputQuantidadePessoas.addEventListener("input", function () {
  erroDespesas.textContent = "";
  atualizarResumoDespesas();
});

btnLimparDespesas.addEventListener("click", function () {
  despesas = [];
  erroDespesas.textContent = "";
  formAdicionarDespesa.reset();
  renderizarDespesas();
  atualizarResumoDespesas();
});

// Inicializa o resumo na carga da página
renderizarDespesas();
atualizarResumoDespesas();