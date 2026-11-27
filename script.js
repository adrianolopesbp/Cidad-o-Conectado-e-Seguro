// ==========================================
// MÓDULO 01: Simulador de Engenharia Social
// ==========================================
const cenarios = [
  {
    contexto: "CENÁRIO 1 DE 4 • WHATSAPP • NÚMERO DESCONHECIDO COM FOTO FAMILIAR",
    texto:
      '"Oi mãe/pai, meu celular caiu e quebrou a tela, esse aqui é meu número novo. Preciso pagar um boleto urgente hoje e meu app do banco não abre aqui, consegue fazer um Pix de R$ 850 e amanhã te devolvo?"',
    ehGolpe: true,
    explicacao:
      "Golpe do Falso Parente. Criminosos copiam fotos de perfil nas redes sociais e criam senso de urgência para impedir que você confirme a identidade. Sempre ligue para o número antigo ou faça chamada de vídeo antes de transferir."
  },
  {
    contexto: "CENÁRIO 2 DE 4 • SMS • SUPOSTA CENTRAL DE SEGURANÇA BANCÁRIA",
    texto:
      '"CAIXA INFORMA: Compra de R$ 2.490,00 aprovada em seu cartão. Caso não reconheça, cancele imediatamente acessando: http://caixa-atendimento-seguro.xyz"',
    ehGolpe: true,
    explicacao:
      "Tentativa de Phishing. Bancos nunca enviam links encurtados ou domínios terminados em '.xyz' por SMS para cancelar compras. Na dúvida, abra o aplicativo oficial do banco."
  },
  {
    contexto: "CENÁRIO 3 DE 4 • SEGURANÇA DE CONTA • VERIFICAÇÃO EM DUAS ETAPAS",
    texto:
      '"Ao abrir o aplicativo oficial do WhatsApp no seu próprio aparelho, aparece uma tela solicitando o PIN de 6 dígitos que você mesmo cadastrou na confirmação em duas etapas."',
    ehGolpe: false,
    explicacao:
      "Procedimento Legítimo. O aplicativo oficial solicita periodicamente o PIN criado por você para reforçar a segurança da conta. Apenas nunca informe esse código por mensagem ou ligação a terceiros."
  },
  {
    contexto: "CENÁRIO 4 DE 4 • INSTAGRAM • PROMOÇÃO COM RETORNO GARANTIDO VIA PIX",
    texto:
      '"PROMOÇÃO RELÂMPAGO PIX: Transfira R$ 100 agora para nossa chave oficial e receba R$ 1.000 de volta na hora! Vagas limitadas apenas hoje."',
    ehGolpe: true,
    explicacao:
      "Golpe Financeiro (Falsa Multiplicação de Pix). Não existe transferência com retorno instantâneo multiplicado. Criminosos invadem perfis reais para divulgar essas falsas promoções."
  }
];

let indiceAtual = 0;
let pontuacao = 0;
let cenarioRespondido = false;

function carregarCenario() {
  const atual = cenarios[indiceAtual];
  document.getElementById("cenarioContexto").textContent = atual.contexto;
  document.getElementById("cenarioTexto").textContent = atual.texto;
  document.getElementById("feedbackCenario").classList.add("hidden");
  document.getElementById("botoesResposta").classList.remove("hidden");
  document.getElementById("placarSimulador").textContent = `Pontuação: ${pontuacao}/${cenarios.length}`;
  cenarioRespondido = false;
}

function responderCenario(respostaUsuarioEhGolpe) {
  if (cenarioRespondido) return;
  cenarioRespondido = true;

  const atual = cenarios[indiceAtual];
  const acertou = respostaUsuarioEhGolpe === atual.ehGolpe;

  if (acertou) {
    pontuacao++;
  }

  document.getElementById("placarSimulador").textContent = `Pontuação: ${pontuacao}/${cenarios.length}`;
  document.getElementById("botoesResposta").classList.add("hidden");

  const feedbackBox = document.getElementById("feedbackCenario");
  const feedbackTitulo = document.getElementById("feedbackTitulo");
  const feedbackExplicacao = document.getElementById("feedbackExplicacao");
  const btnProximo = document.getElementById("btnProximo");

  feedbackBox.classList.remove("hidden", "correct", "wrong");

  if (acertou) {
    feedbackBox.classList.add("correct");
    feedbackTitulo.textContent = "✔ Resposta Correta!";
  } else {
    feedbackBox.classList.add("wrong");
    feedbackTitulo.textContent = atual.ehGolpe
      ? "✖ Atenção! Esta mensagem é uma tentativa de golpe."
      : "✖ Na verdade, este é um alerta legítimo do próprio aplicativo.";
  }

  feedbackExplicacao.textContent = atual.explicacao;
  btnProximo.textContent =
    indiceAtual < cenarios.length - 1 ? "Próximo Cenário →" : "Concluir Diagnóstico";
}

function proximoCenario() {
  if (indiceAtual < cenarios.length - 1) {
    indiceAtual++;
    carregarCenario();
  } else {
    mostrarResultadoFinal();
  }
}

function mostrarResultadoFinal() {
  document.getElementById("areaCenario").classList.add("hidden");
  const finalBox = document.getElementById("resultadoFinalSimulador");
  finalBox.classList.remove("hidden");

  document.getElementById("tituloResultadoFinal").textContent =
    `Diagnóstico Concluído: ${pontuacao} de ${cenarios.length} acertos`;

  let mensagemNivel = "";
  if (pontuacao === 4) {
    mensagemNivel =
      "Excelente! Você identificou todos os padrões de engenharia social. Continue aplicando a regra de sempre confirmar pedidos financeiros por canais oficiais.";
  } else if (pontuacao >= 2) {
    mensagemNivel =
      "Bom desempenho, mas vale atenção redobrada aos sinais de urgência e links suspeitos. Revise o Checklist de Blindagem Digital abaixo.";
  } else {
    mensagemNivel =
      "Atenção: os golpistas exploram exatamente a pressa e a confiança emocional. Pratique novamente os cenários e ative as proteções do Checklist abaixo.";
  }

  document.getElementById("textoResultadoFinal").textContent = mensagemNivel;
  document.getElementById("avisoCopia").textContent = "";
}

function copiarComprovante() {
  const textoComprovante = `✅ Cidadão Conectado e Seguro (Projeto de Extensão ADS - UCSal)\nResultado no Simulador de Engenharia Social: ${pontuacao}/${cenarios.length} acertos.\nAcesse: https://adrianolopesbp.github.io/Cidad-o-Conectado-e-Seguro/`;

  navigator.clipboard.writeText(textoComprovante).then(() => {
    document.getElementById("avisoCopia").textContent =
      "Comprovante copiado! Cole no WhatsApp para compartilhar com familiares.";
  });
}

function reiniciarSimulador() {
  indiceAtual = 0;
  pontuacao = 0;
  document.getElementById("resultadoFinalSimulador").classList.add("hidden");
  document.getElementById("areaCenario").classList.remove("hidden");
  carregarCenario();
}

// ==========================================
// MÓDULO 02: Inspetor Heurístico de Links
// ==========================================
function preencherExemploGolpe() {
  document.getElementById("mensagemInput").value =
    "URGENTE! Seu CPF encontra-se irregular e sua conta será bloqueada hoje. Atualize seus dados agora: http://regulariza-cpf-gov.xyz";
  analisarMensagem();
}

function limparInspetor() {
  document.getElementById("mensagemInput").value = "";
  const resultado = document.getElementById("resultadoInspetor");
  resultado.classList.add("hidden");
  resultado.innerHTML = "";
}

function analisarMensagem() {
  const textoOriginal = document.getElementById("mensagemInput").value.trim();
  const resultado = document.getElementById("resultadoInspetor");

  if (!textoOriginal) {
    resultado.className = "inspector-result medium";
    resultado.innerHTML = "<strong>Digite ou cole um link ou mensagem antes de analisar.</strong>";
    return;
  }

  const texto = textoOriginal.toLowerCase();
  const indicadores = [];

  // 1. Ausência de criptografia SSL/HTTPS
  if (/http:\/\//i.test(texto)) {
    indicadores.push("Conexão insegura detectada (HTTP sem criptografia SSL/HTTPS).");
  }

  // 2. Extensões de domínio frequentemente associadas a phishing
  if (/\.(xyz|top|click|tk|ml|ga|cf|gq|buzz|online|site)\b/i.test(texto)) {
    indicadores.push("Domínio com extensão frequentemente usada em campanhas de phishing (.xyz, .top, .click, etc.).");
  }

  // 3. Encurtadores de URL
  if (/(bit\.ly|tinyurl\.com|cutt\.ly|is\.gd|t\.co|ow\.ly|shorturl\.at|migre\.me)/i.test(texto)) {
    indicadores.push("Uso de encurtador de URL que oculta o endereço real de destino.");
  }

  // 4. Gatilhos psicológicos de urgência ou medo
  if (/(urgente|bloquead[oa]|bloqueio|irregular|suspens[oa]|imediatamente|hoje|última chance|ultima chance|multa)/i.test(texto)) {
    indicadores.push("Gatilho psicológico de urgência ou medo para forçar decisão impulsiva.");
  }

  // 5. Pedidos financeiros atípicos
  if (/(pix|transfer[êe]ncia|transfira|boleto|taxa|pagamento|dep[óo]sito|r\$)/i.test(texto)) {
    indicadores.push("Pedido financeiro atípico ou cobrança inesperada detectada na mensagem.");
  }

  // 6. Solicitação de dados pessoais ou credenciais sensíveis
  if (/(senha|token|c[óo]digo|atualize seus dados|recadastramento|cpf|cart[ãa]o|cvv|pin)/i.test(texto)) {
    indicadores.push("Solicitação de dados pessoais ou credenciais sensíveis (bancos e órgãos oficiais não pedem senha ou atualização cadastral por link).");
  }

  resultado.classList.remove("hidden", "high", "medium", "low");

  if (indicadores.length >= 2) {
    resultado.classList.add("high");
    resultado.innerHTML = `
      <strong>⚠️ ALTO RISCO DE GOLPE DETECTADO (${indicadores.length} indicadores)</strong>
      <ul>${indicadores.map((item) => `<li>${item}</li>`).join("")}</ul>
      <p><strong>Recomendação:</strong> Não clique no link, não responda e não realize transferências.</p>
    `;
  } else if (indicadores.length === 1) {
    resultado.classList.add("medium");
    resultado.innerHTML = `
      <strong>⚠️ ATENÇÃO: SINAL DE ALERTA DETECTADO (1 indicador)</strong>
      <ul><li>${indicadores[0]}</li></ul>
      <p><strong>Recomendação:</strong> Confirme a informação diretamente pelo aplicativo ou telefone oficial antes de prosseguir.</p>
    `;
  } else {
    resultado.classList.add("low");
    resultado.innerHTML = `
      <strong>✅ NENHUM INDICADOR CRÍTICO DETECTADO</strong>
      <p style="margin-top: 6px;"><strong>Recomendação:</strong> Mesmo sem sinais óbvios nesta análise automática, desconfie sempre de remetentes desconhecidos.</p>
    `;
  }
}

// ==========================================
// MÓDULO 03: Checklist com localStorage
// ==========================================
const STORAGE_KEY = "cidadao_seguro_checklist_v1";

function carregarChecklist() {
  const salvos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  const checkboxes = document.querySelectorAll('#listaChecklist input[type="checkbox"]');

  checkboxes.forEach((cb) => {
    const chave = cb.getAttribute("data-check");
    cb.checked = Boolean(salvos[chave]);
  });

  atualizarBarraProgresso(checkboxes);
}

function atualizarChecklist() {
  const checkboxes = document.querySelectorAll('#listaChecklist input[type="checkbox"]');
  const estado = {};

  checkboxes.forEach((cb) => {
    const chave = cb.getAttribute("data-check");
    estado[chave] = cb.checked;
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
  atualizarBarraProgresso(checkboxes);
}

function atualizarBarraProgresso(checkboxes) {
  const total = checkboxes.length;
  const marcados = Array.from(checkboxes).filter((cb) => cb.checked).length;
  const percentual = Math.round((marcados / total) * 100);

  document.getElementById("textoProgresso").textContent = `${percentual}% Protegido`;
  document.getElementById("barraProgresso").style.width = `${percentual}%`;
}

// Inicialização ao carregar a página
document.addEventListener("DOMContentLoaded", () => {
  carregarCenario();
  carregarChecklist();
});
