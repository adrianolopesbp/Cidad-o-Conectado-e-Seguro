// ==========================================
// 1. SIMULADOR DE ENGENHARIA SOCIAL (QUIZ)
// ==========================================
const cenarios = [
  {
    canal: "WhatsApp • Número Desconhecido com Foto Familiar",
    mensagem: "Oi mãe/pai, meu celular caiu e quebrou a tela, esse aqui é meu número novo. Preciso pagar um boleto urgente hoje e meu app do banco não abre aqui, consegue fazer um Pix de R$ 850 e amanhã te devolvo?",
    ehGolpe: true,
    explicacao: "GOLPE CLÁSSICO DO NOVO NÚMERO: Golpistas usam fotos públicas das redes sociais e criam urgência financeira. Sempre ligue por vídeo para o número antigo antes de transferir qualquer valor."
  },
  {
    canal: "SMS • Suposta Transportadora",
    mensagem: "CORREIOS: Seu objeto internacional foi taxado na alfândega. Regularize em até 2 horas para evitar devolução: http://correios-taxa-urgente.xyz/pagar",
    ehGolpe: true,
    explicacao: "PHISHING DE ENTREGA: Domínio falso (.xyz) e protocolo inseguro (http://). Os Correios utilizam exclusivamente o portal oficial 'correios.com.br' e nunca cobram taxas via links encurtados por SMS."
  },
  {
    canal: "Aplicativo Oficial do Banco • Notificação Interna",
    mensagem: "Para sua segurança, acesse a aba 'Meus Limites Pix' diretamente dentro do aplicativo do seu banco para revisar seus limites noturnos.",
    ehGolpe: false,
    explicacao: "COMUNICAÇÃO SEGURA: A orientação não pede senha, não envia links externos e instrui o usuário a navegar diretamente dentro do aplicativo oficial."
  },
  {
    canal: "Ligação Telefônica • Falsa Central de Segurança",
    mensagem: "Aqui é da Central de Fraudes do seu banco. Detectamos uma compra de R$ 2.400 no seu cartão. Para cancelar agora, preciso que você faça um Pix de estorno para a chave CNPJ da central.",
    ehGolpe: true,
    explicacao: "GOLPE DA FALSA CENTRAL: Nenhum banco solicita que o cliente faça um Pix para 'estornar' ou 'cancelar' uma compra suspeita. Desligue imediatamente e ligue de outro aparelho para o número no verso do cartão."
  }
];

let indiceAtual = 0;
let pontuacao = 0;
let respondeuAtual = false;

const quizContainer = document.getElementById("quiz-container");
const scoreDisplay = document.getElementById("quiz-score");

function renderizarCenario() {
  if (indiceAtual >= cenarios.length) {
    quizContainer.innerHTML = `
      <div class="scenario-card">
        <h3>Diagnóstico Concluído!</h3>
        <p style="margin: 10px 0;">Você acertou <strong>${pontuacao} de ${cenarios.length}</strong> cenários de engenharia social.</p>
        <p>${pontuacao === cenarios.length 
          ? "Excelente! Você demonstrou alta capacidade de identificar sinais de fraude digital." 
          : "Atenção: revise os alertas acima e utilize o Checklist de Blindagem abaixo para proteger suas contas."}</p>
        <button onclick="reiniciarQuiz()" class="btn btn-primary" style="margin-top: 14px;">Refazer Simulação</button>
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

function avaliarResposta(escolhaUsuario) {
  if (respondeuAtual) return;
  respondeuAtual = true;

  const item = cenarios[indiceAtual];
  const acertou = escolhaUsuario === item.ehGolpe;

  if (acertou) {
    pontuacao++;
    scoreDisplay.textContent = `Pontuação: ${pontuacao} / ${cenarios.length}`;
  }

  const feedbackEl = document.getElementById("quiz-feedback");
  feedbackEl.innerHTML = `
    <div class="feedback-box ${acertou ? "feedback-correct" : "feedback-wrong"}">
      <strong>${acertou ? "✔ Resposta Correta!" : "✖ Atenção — Risco Identificado!"}</strong>
      <p style="margin-top: 6px; color: inherit;">${item.explicacao}</p>
      <button onclick="proximoCenario()" class="btn btn-primary" style="margin-top: 12px;">
        ${indiceAtual + 1 < cenarios.length ? "Próximo Cenário →" : "Ver Resultado Final"}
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
  scoreDisplay.textContent = `Pontuação: 0 / ${cenarios.length}`;
  renderizarCenario();
}

renderizarCenario();

// ==========================================
// 2. INSPETOR HEURÍSTICO DE LINKS E MENSAGENS
// ==========================================
const inputSuspeito = document.getElementById("input-suspeito");
const resultadoAnalise = document.getElementById("resultado-analise");

document.getElementById("btn-exemplo-golpe").addEventListener("click", () => {
  inputSuspeito.value = "URGENTE: Seu Pix foi bloqueado! Acesse http://banco-seguranca-atualiza.xyz/pix e confirme sua senha em 10 minutos.";
});

document.getElementById("btn-limpar").addEventListener("click", () => {
  inputSuspeito.value = "";
  resultadoAnalise.className = "analysis-result hidden";
});

document.getElementById("btn-analisar").addEventListener("click", () => {
  const texto = inputSuspeito.value.trim();
  if (!texto) {
    alert("Cole um link ou mensagem para analisar.");
    return;
  }

  const textoLower = texto.toLowerCase();
  const alertas = [];

  if (textoLower.includes("http://")) {
    alertas.push("Conexão sem criptografia (HTTP sem cadeado HTTPS).");
  }
  if (/\.(xyz|top|club|online|site|icu|vip|tk|ml)\b/.test(textoLower)) {
    alertas.push("Extensão de domínio frequentemente usada em campanhas de phishing (.xyz, .top, .online, etc.).");
  }
  if (/(bit\.ly|tinyurl|is\.gd|cutt\.ly|encurtador)/.test(textoLower)) {
    alertas.push("Uso de encurtador de URL que oculta o destino real do site.");
  }
  if (/(urgente|bloqueado|hoje|última chance|2 horas|taxa|estorno|pix|senha|atualize)/.test(textoLower)) {
    alertas.push("Gatilhos psicológicos de urgência, medo financeiro ou pedido de senha/Pix.");
  }
  if (/(número novo|troquei de número|meu celular quebrou)/.test(textoLower)) {
    alertas.push("Padrão típico do golpe de clonagem/falsificação de identidade no WhatsApp.");
  }

  resultadoAnalise.classList.remove("hidden", "risk-high", "risk-medium", "risk-low");

  if (alertas.length >= 2) {
    resultadoAnalise.classList.add("risk-high");
    resultadoAnalise.innerHTML = `
      <strong>🚨 ALTO RISCO DE GOLPE DETECTADO (${alertas.length} sinais encontrados)</strong>
      <ul>${alertas.map(a => `<li>${a}</li>`).join("")}</ul>
      <p style="margin-top: 8px; color: inherit;"><strong>Recomendação:</strong> Não clique no link, não responda e bloqueie o remetente.</p>
    `;
  } else if (alertas.length === 1) {
    resultadoAnalise.classList.add("risk-medium");
    resultadoAnalise.innerHTML = `
      <strong>⚠️ ATENÇÃO — SINAL DE ALERTA ENCONTRADO</strong>
      <ul><li>${alertas[0]}</li></ul>
      <p style="margin-top: 8px; color: inherit;"><strong>Recomendação:</strong> Confirme a informação diretamente no aplicativo ou site oficial antes de agir.</p>
    `;
  } else {
    resultadoAnalise.classList.add("risk-low");
    resultadoAnalise.innerHTML = `
      <strong>✅ NENHUM PADRÃO ÓBVIO DE FRAUDE DETECTADO</strong>
      <p style="margin-top: 6px; color: inherit;">Mesmo sem alertas automáticos, nunca informe senhas, códigos SMS ou transfira valores sob pressão.</p>
    `;
  }
});

// ==========================================
// 3. CHECKLIST DE BLINDAGEM DIGITAL
// ==========================================
const checkboxes = document.querySelectorAll(".security-check");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");

function atualizarProgresso() {
  const total = checkboxes.length;
  const marcados = document.querySelectorAll(".security-check:checked").length;
  const percentual = Math.round((marcados / total) * 100);

  progressFill.style.width = `${percentual}%`;
  progressText.textContent = `${percentual}% Protegido (${marcados}/${total})`;
}

checkboxes.forEach(cb => cb.addEventListener("change", atualizarProgresso));
