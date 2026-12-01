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

function formatarDetalhamentoDespesas(listaDespesas) {
  let detalhamento = "";

  listaDespesas.forEach(function (despesa, indice) {
    detalhamento +=
      (indice + 1) +
      ". " +
      despesa.descricao +
      ": R$ " +
      despesa.valor.toFixed(2) +
      "\n";
  });

  return detalhamento;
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
  // Array de objetos representando cada despesa cadastrada (Etapa 2)
  const despesas = [];
  let continuar = true;

  do {
    const entradaDescricao = prompt("Informe a descrição da despesa (ex.: Almoço, Combustível, Mercado):");

    if (entradaDescricao === null || entradaDescricao.trim() === "") {
      alert("Descrição inválida! Informe o nome da despesa.");
    } else {
      const entradaValor = prompt("Informe o valor da despesa '" + entradaDescricao.trim() + "' (R$):");

      if (entradaValor === null || entradaValor.trim() === "") {
        alert("Valor inválido! Informe um valor numérico maior que zero.");
      } else {
        const valorDespesa = Number(entradaValor);

        if (isNaN(valorDespesa) || valorDespesa <= 0) {
          alert("Valor inválido! A despesa deve ser maior que zero.");
        } else {
          const despesa = {
            descricao: entradaDescricao.trim(),
            valor: valorDespesa
          };
          despesas.push(despesa);
        }
      }
    }

    continuar = confirm("Deseja informar outra despesa?\n(OK = Sim | Cancelar = Não)");
  } while (continuar);

  if (despesas.length === 0) {
    alert("Nenhuma despesa válida foi cadastrada.");
    return;
  }

  const entradaPessoas = prompt("Informe a quantidade de pessoas para dividir a despesa:");

  if (entradaPessoas === null || entradaPessoas.trim() === "") {
    alert("Operação cancelada ou campo vazio!");
    return;
  }

  const quantidadePessoas = Number(entradaPessoas);

  if (isNaN(quantidadePessoas) || quantidadePessoas <= 0 || quantidadePessoas % 1 !== 0) {
    alert("Quantidade de pessoas inválida! Informe um número inteiro maior que zero.");
    return;
  }

  const totalDespesas = calcularTotalDespesas(despesas);
  const valorPorPessoa = calcularValorPorPessoa(totalDespesas, quantidadePessoas);
  const detalhamento = formatarDetalhamentoDespesas(despesas);

  alert(
    "=== Divisor de Despesas ===\n\n" +
    "Detalhamento das despesas:\n" +
    detalhamento + "\n" +
    "Total das despesas: R$ " + totalDespesas.toFixed(2) + "\n" +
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