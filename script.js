// =========================================================
// MÓDULO 1: SIMULADOR DE ENGENHARIA SOCIAL
// =========================================================
const cenarios = [
  {
    canal: "WhatsApp • Número Desconhecido com Foto Familiar",
    mensagem: "Oi mãe/pai, meu celular caiu e quebrou a tela, esse aqui é meu número novo. Preciso pagar um boleto urgente hoje e meu app do banco não abre aqui, consegue fazer um Pix de R$ 850 e amanhã te devolvo?",
    ehGolpe: true,
    explicacao: "Clássico golpe do 'falso parente'. Golpistas pegam a foto do perfil da vítima, criam senso de urgência e pedem Pix para conta de terceiros. Sempre ligue para o número antigo ou faça chamada de vídeo antes de transferir."
  },
  {
    canal: "SMS • Suposta Central de Segurança Bancária",
    mensagem: "CAIXA INFORMA: Compra de R$ 2.490,00 aprovada em seu cartão. Caso não reconheça, cancele imediatamente acessando: http://caixa-atendimento-seguro.xyz",
    ehGolpe: true,
    explicacao: "Tentativa de Phishing. Bancos nunca enviam links encurtados ou domínios terminados em '.xyz' por SMS para cancelar compras. Na dúvida, abra o aplicativo oficial do banco."
  },
  {
    canal: "E-mail Institucional • Autenticação Oficial",
    mensagem: "Seu código de verificação de duas etapas foi solicitado. Nunca compartilhe este código com ninguém, nem mesmo com funcionários da empresa.",
    ehGolpe: false,
    explicacao: "Mensagem legítima de alerta de segurança. Ela não pede cliques em links externos nem solicita dados pessoais, apenas informa sobre o código que você mesmo pediu."
  },
  {
    canal: "Instagram • Promoção de Pix Premiado",
    mensagem: "PARABÉNS! Você foi selecionado no nosso Pix Solidário! Envie uma taxa de confirmação de R$ 50,00 via Pix agora e receba R$ 1.500,00 na hora na sua conta!",
    ehGolpe: true,
    explicacao: "Golpe do 'Urubu do Pix' / falsa promoção. Nenhuma promoção legítima exige pagamento antecipado para liberar um prêmio."
  }
];

let indiceAtual = 0;
let pontuacao = 0;
let respondeuAtual = false;

const quizContainer = document.getElementById("quiz-container");
const quizScoreEl = document.getElementById("quiz-score");

function renderizarCenario() {
  if (indiceAtual >= cenarios.length) {
    const nivel = pontuacao === cenarios.length
      ? "Blindado (Alto nível de percepção de risco)"
      : pontuacao >= 2
      ? "Atenção Moderada (Requer revisão dos alertas)"
      : "Vulnerável (Recomendado aplicar o Checklist imediatamente)";

    quizContainer.innerHTML = `
      <div class="scenario-card">
        <h3>Diagnóstico Concluído!</h3>
        <p style="margin: 8px 0;">Pontuação obtida: <strong>${pontuacao} de ${cenarios.length}</strong> — <strong>${nivel}</strong></p>
        <p>${pontuacao === cenarios.length 
          ? "Excelente! Você demonstrou alta capacidade de identificar sinais de fraude digital." 
          : "Atenção: revise os alertas acima e utilize o Checklist de Blindagem abaixo para proteger suas contas."}</p>
        <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 14px;">
          <button onclick="copiarDiagnostico('${nivel}')" class="btn btn-primary" id="btn-copiar-diag">📋 Copiar Comprovante do Teste</button>
          <button onclick="reiniciarQuiz()" class="btn btn-outline">Refazer Simulação</button>
        </div>
      </div>
    `;
    return;
  }

  respondeuAtual = false;
  const item = cenarios[indiceAtual];

  quizContainer.innerHTML = `
    <div class="scenario-card">
      <div class="scenario-channel">Cenário ${indiceAtual + 1} de ${cenarios.length} • ${item.canal}</div>
      <div class="scenario-text">"${item.mensagem}"</div>
    </div>
    <div class="quiz-options">
      <button onclick="avaliarResposta(true)" class="btn btn-outline">🚨 É Golpe / Fraude</button>
      <button onclick="avaliarResposta(false)" class="btn btn-outline">✅ Mensagem Legítima</button>
    </div>
    <div id="quiz-feedback"></div>
  `;
}

function copiarDiagnostico(nivel) {
  const resumo = `🛡️ Cidadão Conectado e Seguro (UCSal - Extensão ADS)\nResultado do Simulador: ${pontuacao}/${cenarios.length} acertos\nClassificação: ${nivel}\nTeste realizado em: https://adrianolopesbp.github.io/Cidad-o-Conectado-e-Seguro/`;
  navigator.clipboard.writeText(resumo).then(() => {
    const btn = document.getElementById("btn-copiar-diag");
    btn.textContent = "✅ Comprovante Copiado!";
    setTimeout(() => { btn.textContent = "📋 Copiar Comprovante do Teste"; }, 2500);
  });
}

function avaliarResposta(escolhaUsuario) {
  if (respondeuAtual) return;
  respondeuAtual = true;

  const item = cenarios[indiceAtual];
  const acertou = escolhaUsuario === item.ehGolpe;
  if (acertou) {
    pontuacao++;
    quizScoreEl.textContent = `Pontuação: ${pontuacao} / ${cenarios.length}`;
  }

  const feedbackEl = document.getElementById("quiz-feedback");
  feedbackEl.innerHTML = `
    <div class="feedback-box ${acertou ? 'feedback-correct' : 'feedback-wrong'}">
      <strong>${acertou ? '✔️ Resposta Correta!' : '❌ Atenção ao Sinal de Risco!'}</strong>
      <p style="margin-top: 6px;">${item.explicacao}</p>
      <button onclick="proximoCenario()" class="btn btn-primary" style="margin-top: 12px;">
        ${indiceAtual + 1 < cenarios.length ? 'Próximo Cenário →' : 'Ver Resultado Final'}
      </button>
    </div>
  `;
}

function proximoCenario() {
  indiceAtual++;
  renderizarCenario();
}

function reiniciarQuiz() {
  indiceAtual = 0;
  pontuacao = 0;
  quizScoreEl.textContent = `Pontuação: 0 / ${cenarios.length}`;
  renderizarCenario();
}

renderizarCenario();


// =========================================================
// MÓDULO 2: INSPETOR HEURÍSTICO DE LINKS E MENSAGENS
// =========================================================
const inputSuspeito = document.getElementById("input-suspeito");
const resultadoAnalise = document.getElementById("resultado-analise");

document.getElementById("btn-analisar").addEventListener("click", () => {
  const texto = inputSuspeito.value.trim();
  if (!texto) {
    alert("Por favor, cole um link ou texto suspeito para analisar.");
    return;
  }

  const textoLower = texto.toLowerCase();
  const alertas = [];

  if (textoLower.includes("http://")) {
    alertas.push("Conexão insegura detectada (HTTP sem criptografia SSL/HTTPS).");
  }
  if (/\.(xyz|top|club|info|tk|ml|ga|cf|pw|click|link)\b/.test(textoLower)) {
    alertas.push("Domínio com extensão frequentemente usada em campanhas de phishing (.xyz, .top, .click, etc.).");
  }
  if (/(bit\.ly|tinyurl|cutt\.ly|is\.gd|t\.co)/.test(textoLower)) {
    alertas.push("Link encurtado detectado: oculta o endereço real de destino.");
  }
  if (/(urgente|bloqueio|bloqueada|imediato|hoje|última chance|expira|multa|cpf irregular)/.test(textoLower)) {
    alertas.push("Gatilho psicológico de urgência ou medo para forçar decisão impulsiva.");
  }
  if (/(número novo|troquei de número|faz um pix|empresta|boleto|prêmio|resgate|taxa)/.test(textoLower)) {
    alertas.push("Padrão típico de engenharia social financeira (pedido de Pix ou troca de número).");
  }
  if (/(senha|token|código sms|cvv|cartão|atualize seus dados)/.test(textoLower)) {
    alertas.push("Solicitação de credenciais sensíveis (bancos oficiais não pedem senha por link).");
  }

  resultadoAnalise.classList.remove("hidden", "risk-high", "risk-medium", "risk-low");

  if (alertas.length >= 2) {
    resultadoAnalise.classList.add("risk-high");
    resultadoAnalise.innerHTML = `
      <strong>🚨 ALTO RISCO DE GOLPE DETECTADO (${alertas.length} indicadores)</strong>
      <ul>${alertas.map(a => `<li>${a}</li>`).join("")}</ul>
      <p style="margin-top: 10px;"><strong>Recomendação:</strong> Não clique no link, não responda e não realize transferências.</p>
    `;
  } else if (alertas.length === 1) {
    resultadoAnalise.classList.add("risk-medium");
    resultadoAnalise.innerHTML = `
      <strong>⚠️ ATENÇÃO: SINAL DE ALERTA IDENTIFICADO</strong>
      <ul><li>${alertas[0]}</li></ul>
      <p style="margin-top: 10px;"><strong>Recomendação:</strong> Confirme a veracidade por um canal oficial antes de prosseguir.</p>
    `;
  } else {
    resultadoAnalise.classList.add("risk-low");
    resultadoAnalise.innerHTML = `
      <strong>✅ NENHUM INDICADOR ÓBVIO DE PHISHING ENCONTRADO</strong>
      <p style="margin-top: 6px;">Mesmo sem alertas automáticos, mantenha a cautela e nunca compartilhe senhas ou códigos SMS.</p>
    `;
  }
});

document.getElementById("btn-exemplo-golpe").addEventListener("click", () => {
  inputSuspeito.value = "URGENTE: Seu CPF encontra-se irregular e sua conta será bloqueada hoje. Atualize seus dados agora: http://regulariza-cpf-gov.xyz";
  document.getElementById("btn-analisar").click();
});

document.getElementById("btn-limpar").addEventListener("click", () => {
  inputSuspeito.value = "";
  resultadoAnalise.classList.add("hidden");
});


// =========================================================
// MÓDULO 3: CHECKLIST INTERATIVO COM PERSISTÊNCIA LOCAL
// =========================================================
const checkboxes = document.querySelectorAll(".security-check");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");

function atualizarProgresso() {
  const total = checkboxes.length;
  const marcados = Array.from(checkboxes).filter(cb => cb.checked).length;
  const percentual = Math.round((marcados / total) * 100);

  progressText.textContent = `${percentual}% Protegido`;
  progressFill.style.width = `${percentual}%`;

  const estado = Array.from(checkboxes).map(cb => cb.checked);
  localStorage.setItem("checklist_cidadao_seguro", JSON.stringify(estado));
}

function carregarChecklist() {
  const salvo = localStorage.getItem("checklist_cidadao_seguro");
  if (salvo) {
    const estado = JSON.parse(salvo);
    checkboxes.forEach((cb, idx) => {
      if (estado[idx]) cb.checked = true;
    });
  }
  atualizarProgresso();
}

checkboxes.forEach(cb => cb.addEventListener("change", atualizarProgresso));
carregarChecklist();
