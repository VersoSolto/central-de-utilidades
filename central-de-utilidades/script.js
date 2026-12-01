// =========================================================
// FUNÇÕES DE CÁLCULO (Lógica pura com parâmetros e return)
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

  // Aplica rendimento sobre o saldo acumulado e soma o aporte ao final de cada mês
  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo * (1 + taxaMensal / 100) + aporteMensal;
  }

  return saldo;
}

function calcularValorPorPessoa(totalDespesas, quantidadePessoas) {
  return totalDespesas / quantidadePessoas;
}

// =========================================================
// FUNÇÕES DE INTERAÇÃO (Entradas com prompt e saídas com alert)
// =========================================================

function executarCalculadoraDescontos() {
  const entradaPreco = prompt("Informe o preço original do produto (R$):");
  const entradaDesconto = prompt("Informe o percentual de desconto (%):");

  if (entradaPreco === null || entradaPreco === "" || entradaDesconto === null || entradaDesconto === "") {
    alert("Operação cancelada ou campo vazio! Preencha todos os valores.");
    return;
  }

  const precoOriginal = Number(entradaPreco);
  const percentualDesconto = Number(entradaDesconto);

  if (isNaN(precoOriginal) || precoOriginal <= 0 || isNaN(percentualDesconto) || percentualDesconto < 0 || percentualDesconto > 100) {
    alert("Dados inválidos! Informe um preço maior que zero e um desconto entre 0% e 100%.");
    return;
  }

  const precoFinal = calcularDesconto(precoOriginal, percentualDesconto);
  const valorEconomizado = precoOriginal - precoFinal;

  alert(
    "=== Calculadora de Descontos ===\n" +
    "Preço original: R$ " + precoOriginal.toFixed(2) + "\n" +
    "Desconto aplicado: " + percentualDesconto.toFixed(1) + "%\n" +
    "Valor economizado: R$ " + valorEconomizado.toFixed(2) + "\n" +
    "Preço final: R$ " + precoFinal.toFixed(2)
  );
}

function executarCalculadoraParcelas() {
  const entradaTotal = prompt("Informe o valor total da compra (R$):");
  const entradaParcelas = prompt("Informe a quantidade de parcelas:");

  if (entradaTotal === null || entradaTotal === "" || entradaParcelas === null || entradaParcelas === "") {
    alert("Operação cancelada ou campo vazio! Preencha todos os valores.");
    return;
  }

  const valorTotal = Number(entradaTotal);
  const quantidadeParcelas = Number(entradaParcelas);

  if (isNaN(valorTotal) || valorTotal <= 0) {
    alert("Valor total inválido! Informe um valor maior que zero.");
    return;
  }

  if (isNaN(quantidadeParcelas) || quantidadeParcelas <= 0 || quantidadeParcelas % 1 !== 0) {
    alert("Quantidade de parcelas inválida! Informe um número inteiro maior que zero.");
    return;
  }

  const valorParcela = calcularValorParcela(valorTotal, quantidadeParcelas);

  alert(
    "=== Calculadora de Parcelas ===\n" +
    "Valor total da compra: R$ " + valorTotal.toFixed(2) + "\n" +
    "Parcelamento: " + quantidadeParcelas + "x sem juros\n" +
    "Valor de cada parcela: R$ " + valorParcela.toFixed(2)
  );
}

function executarSimuladorInvestimentos() {
  const entradaInicial = prompt("Informe o valor inicial do investimento (R$):");
  const entradaAporte = prompt("Informe o valor do aporte mensal (R$):");
  const entradaTaxa = prompt("Informe a taxa de rendimento mensal (%):");
  const entradaMeses = prompt("Informe o período do investimento (em meses):");

  if (
    entradaInicial === null || entradaInicial === "" ||
    entradaAporte === null || entradaAporte === "" ||
    entradaTaxa === null || entradaTaxa === "" ||
    entradaMeses === null || entradaMeses === ""
  ) {
    alert("Operação cancelada ou campo vazio! Preencha todos os valores.");
    return;
  }

  const valorInicial = Number(entradaInicial);
  const aporteMensal = Number(entradaAporte);
  const taxaMensal = Number(entradaTaxa);
  const meses = Number(entradaMeses);

  if (
    isNaN(valorInicial) || valorInicial < 0 ||
    isNaN(aporteMensal) || aporteMensal < 0 ||
    isNaN(taxaMensal) || taxaMensal < 0 ||
    isNaN(meses) || meses <= 0 || meses % 1 !== 0
  ) {
    alert("Dados inválidos! Verifique os valores informados e tente novamente.");
    return;
  }

  const saldoFinal = simularInvestimento(valorInicial, aporteMensal, taxaMensal, meses);
  const totalInvestido = valorInicial + (aporteMensal * meses);
  const rendimentoObtido = saldoFinal - totalInvestido;

  alert(
    "=== Simulador de Investimentos ===\n" +
    "Período: " + meses + " meses\n" +
    "Total investido: R$ " + totalInvestido.toFixed(2) + "\n" +
    "Rendimento obtido: R$ " + rendimentoObtido.toFixed(2) + "\n" +
    "Saldo final: R$ " + saldoFinal.toFixed(2)
  );
}

function executarDivisorDespesas() {
  let totalDespesas = 0;
  let valorDespesa;

  // Laço do...while obrigatório para acumular despesas até digitar 0
  do {
    const entrada = prompt("Informe o valor da despesa (R$) ou digite 0 para encerrar:");

    if (entrada === null || entrada === "") {
      alert("Entrada vazia ou cancelada. Informe um valor numérico ou 0 para encerrar.");
      valorDespesa = -1;
    } else {
      valorDespesa = Number(entrada);

      if (isNaN(valorDespesa) || valorDespesa < 0) {
        alert("Valor inválido! Informe um número positivo ou 0 para encerrar.");
      } else if (valorDespesa > 0) {
        totalDespesas += valorDespesa;
      }
    }
  } while (valorDespesa !== 0);

  if (totalDespesas === 0) {
    alert("Nenhuma despesa foi registrada.");
    return;
  }

  const entradaPessoas = prompt("Informe a quantidade de pessoas para dividir a despesa:");

  if (entradaPessoas === null || entradaPessoas === "") {
    alert("Operação cancelada ou campo vazio!");
    return;
  }

  const quantidadePessoas = Number(entradaPessoas);

  if (isNaN(quantidadePessoas) || quantidadePessoas <= 0 || quantidadePessoas % 1 !== 0) {
    alert("Quantidade de pessoas inválida! Informe um número inteiro maior que zero.");
    return;
  }

  const valorPorPessoa = calcularValorPorPessoa(totalDespesas, quantidadePessoas);

  alert(
    "=== Divisor de Despesas ===\n" +
    "Total acumulado: R$ " + totalDespesas.toFixed(2) + "\n" +
    "Quantidade de pessoas: " + quantidadePessoas + "\n" +
    "Valor por pessoa: R$ " + valorPorPessoa.toFixed(2)
  );
}

// =========================================================
// MENU PRINCIPAL DA APLICAÇÃO
// =========================================================

function iniciarCentralDeUtilidades() {
  let opcao;

  do {
    opcao = prompt(
      "=== Central de Utilidades ===\n" +
      "Escolha uma ferramenta:\n" +
      "1 - Calculadora de Descontos\n" +
      "2 - Calculadora de Parcelas\n" +
      "3 - Simulador de Investimentos\n" +
      "4 - Divisor de Despesas\n" +
      "0 - Sair"
    );

    if (opcao === null) {
      break;
    }

    switch (opcao) {
      case "1":
        executarCalculadoraDescontos();
        break;
      case "2":
        executarCalculadoraParcelas();
        break;
      case "3":
        executarSimuladorInvestimentos();
        break;
      case "4":
        executarDivisorDespesas();
        break;
      case "0":
        alert("Encerrando a Central de Utilidades.");
        break;
      default:
        alert("Opção inválida! Escolha um número de 0 a 4.");
    }
  } while (opcao !== "0");
}

iniciarCentralDeUtilidades();