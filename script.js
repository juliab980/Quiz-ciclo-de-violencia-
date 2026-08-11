// ========== DADOS DO QUIZ ==========
const perguntas = [
  {
    pergunta: "Quais são as três fases clássicas do ciclo da violência?",
    opcoes: [
      "Tensão, Explosão e Lua de Mel",
      "Raiva, Tristeza e Perdão",
      "Discussão, Separação e Reconciliação",
      "Controle, Isolamento e Ameaças"
    ],
    correta: 0
  },
  {
    pergunta: "No livro É Assim que Acaba, quem é o parceiro de Lily que comete violência?",
    opcoes: ["Atlas Corrigan", "Ryle Kincaid", "Andrew Bloom", "Ellen"],
    correta: 1
  },
  {
    pergunta: "O que geralmente acontece na fase da 'Lua de Mel'?",
    opcoes: [
      "O agressor fica mais agressivo",
      "O agressor pede desculpas e promete mudar",
      "A vítima sempre termina o relacionamento",
      "Não existe essa fase"
    ],
    correta: 1
  },
  {
    pergunta: "Lily presencia violência doméstica na infância entre quais personagens?",
    opcoes: [
      "Seus tios",
      "Seus pais (Andrew e Jenny)",
      "Seus avós",
      "Não há violência na infância dela"
    ],
    correta: 1
  },
  {
    pergunta: "Uma das características importantes do ciclo da violência é:",
    opcoes: [
      "Ele sempre termina sozinho",
      "A intensidade dos episódios costuma aumentar com o tempo",
      "Só ocorre violência física",
      "A vítima é a responsável por interrompê-lo"
    ],
    correta: 1
  },
  {
    pergunta: "No livro, o que representa o nome 'Atlas' para Lily?",
    opcoes: [
      "Um simples amigo de infância",
      "Um símbolo de segurança e um caminho diferente do ciclo de abuso",
      "O irmão de Ryle",
      "Um personagem secundário sem importância"
    ],
    correta: 1
  },
  {
    pergunta: "Por que muitas vítimas demoram a sair de relacionamentos abusivos?",
    opcoes: [
      "Porque gostam da violência",
      "Por causa da esperança de mudança, medo, dependência emocional e isolamento",
      "Porque não percebem que estão sendo agredidas",
      "Apenas por questões financeiras"
    ],
    correta: 1
  },
  {
    pergunta: "Qual mensagem central o livro transmite sobre o ciclo da violência?",
    opcoes: [
      "O amor sempre supera a violência",
      "É possível e necessário romper o ciclo, mesmo quando é difícil",
      "A violência é normal em alguns relacionamentos",
      "Só mulheres sofrem violência doméstica"
    ],
    correta: 1
  }
];

let perguntaAtual = 0;
let pontuacao = 0;
let respostasSelecionadas = [];
let quizFinalizado = false;

// URL do Quiz (substitua pelo link real depois de hospedar os arquivos)
const urlQR = "https://SEU-LINK-AQUI.com/quiz-ciclo-violencia";

// ========== FUNÇÕES DE NAVEGAÇÃO ==========
function iniciarQuiz() {
  document.getElementById('apresentacao').style.display = 'none';
  document.getElementById('quiz-section').style.display = 'block';
  document.getElementById('resultado').style.display = 'none';
  perguntaAtual = 0;
  pontuacao = 0;
  respostasSelecionadas = [];
  quizFinalizado = false;
  renderizarPergunta();
  atualizarProgresso();
}

function voltarApresentacao() {
  document.getElementById('apresentacao').style.display = 'block';
  document.getElementById('quiz-section').style.display = 'none';
  document.getElementById('resultado').style.display = 'none';
}

// ========== QUIZ ==========
function renderizarPergunta() {
  const container = document.getElementById('perguntas-container');
  const p = perguntas[perguntaAtual];

  let html = `
    <div class="pergunta ativa">
      <h3>${perguntaAtual + 1}. ${p.pergunta}</h3>
      <div class="opcoes">
  `;

  p.opcoes.forEach((opcao, index) => {
    html += `<div class="opcao" onclick="selecionarOpcao(${index})" data-index="${index}">${opcao}</div>`;
  });

  html += `</div></div>`;
  container.innerHTML = html;

  document.getElementById('btn-proximo').disabled = true;
  document.getElementById('btn-proximo').textContent = 
    perguntaAtual === perguntas.length - 1 ? 'Ver Resultado' : 'Próxima';
}

function selecionarOpcao(index) {
  if (quizFinalizado) return;

  const opcoes = document.querySelectorAll('.opcao');
  opcoes.forEach(o => o.classList.remove('selecionada'));
  opcoes[index].classList.add('selecionada');

  respostasSelecionadas[perguntaAtual] = index;
  document.getElementById('btn-proximo').disabled = false;
}

function proximaPergunta() {
  const selecionada = respostasSelecionadas[perguntaAtual];
  if (selecionada === undefined) return;

  if (selecionada === perguntas[perguntaAtual].correta) {
    pontuacao++;
  }

  const opcoes = document.querySelectorAll('.opcao');
  opcoes.forEach((op, i) => {
    op.style.pointerEvents = 'none';
    if (i === perguntas[perguntaAtual].correta) {
      op.classList.add('correta');
    } else if (i === selecionada) {
      op.classList.add('errada');
    }
  });

  setTimeout(() => {
    perguntaAtual++;
    if (perguntaAtual < perguntas.length) {
      renderizarPergunta();
      atualizarProgresso();
    } else {
      mostrarResultado();
    }
  }, 900);
}

function atualizarProgresso() {
  const porcentagem = (perguntaAtual / perguntas.length) * 100;
  document.getElementById('progresso-bar').style.width = porcentagem + '%';
}

function mostrarResultado() {
  quizFinalizado = true;
  document.getElementById('quiz-section').style.display = 'none';
  document.getElementById('resultado').style.display = 'block';

  document.getElementById('pontuacao').textContent = `${pontuacao}/${perguntas.length}`;

  let mensagem = '';
  const percentual = (pontuacao / perguntas.length) * 100;

  if (percentual >= 90) {
    mensagem = 'Excelente! Você entendeu muito bem o ciclo da violência e a mensagem do livro.';
  } else if (percentual >= 70) {
    mensagem = 'Muito bom! Você tem um bom conhecimento sobre o assunto.';
  } else if (percentual >= 50) {
    mensagem = 'Bom esforço! Vale a pena reler a apresentação e refletir sobre os pontos.';
  } else {
    mensagem = 'Continue aprendendo. Entender o ciclo da violência é um passo importante.';
  }
  document.getElementById('mensagem-resultado').textContent = mensagem;

  carregarRanking();
}

// ========== QR CODE (download) ==========
function baixarQR(origem) {
  const imgId = origem === 'apresentacao' ? 'qrcode-apresentacao' : 'qrcode';
  const img = document.getElementById(imgId);

  if (!img || !img.src) {
    alert('QR Code não encontrado.');
    return;
  }

  // Abre a imagem em nova aba para o usuário poder salvar (mais compatível)
  // Ou força download quando possível
  const link = document.createElement('a');
  link.href = img.src;
  link.download = 'qrcode-ligue-180.png';
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function copiarLink() {
  navigator.clipboard.writeText(urlQR).then(() => {
    alert('Link do Quiz copiado para a área de transferência!');
  }).catch(() => {
    prompt('Copie o link abaixo:', urlQR);
  });
}

// ========== RANKING ==========
function salvarRanking() {
  const nome = document.getElementById('nome-jogador').value.trim() || 'Anônimo';
  let ranking = JSON.parse(localStorage.getItem('rankingCicloViolencia') || '[]');

  ranking.push({
    nome: nome,
    pontos: pontuacao,
    data: new Date().toLocaleDateString('pt-BR')
  });

  ranking.sort((a, b) => b.pontos - a.pontos);
  ranking = ranking.slice(0, 10);

  localStorage.setItem('rankingCicloViolencia', JSON.stringify(ranking));
  carregarRanking();
  document.getElementById('nome-jogador').value = '';
  alert('Resultado salvo no ranking!');
}

function carregarRanking() {
  const ranking = JSON.parse(localStorage.getItem('rankingCicloViolencia') || '[]');
  const lista = document.getElementById('ranking-lista');

  if (!lista) return;

  if (ranking.length === 0) {
    lista.innerHTML = '<li style="justify-content:center; color:#888;">Nenhum resultado salvo ainda</li>';
    return;
  }

  lista.innerHTML = ranking.map((item, index) => `
    <li>
      <span><strong>${index + 1}º</strong> — ${item.nome}</span>
      <span>${item.pontos}/${perguntas.length} • ${item.data}</span>
    </li>
  `).join('');
}

function reiniciarQuiz() {
  iniciarQuiz();
}

// ========== INICIALIZAÇÃO ==========
window.onload = () => {
  carregarRanking();
};
