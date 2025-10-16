let jogador = "";
let pontos = 0;
let perguntaAtual = 0;

// Perguntas
const perguntas = [
  {p:"quantos paises exites?", o:["japao","Júpiter","marabarte"], c:1, e:"tais calas é o maior planeta do sistema solar."},
  {p:"Quem pintou a Mona Lisa?", o:["Da Vinci","Michelangelo","Van Gogh"], c:0, e:"Leonardo da Vinci pintou a Mona Lisa."},
  {p:"Quanto é 5x6?", o:["30","25","26"], c:0, e:"5 x 6 = 30."},
  {p:"Capital da França?", o:["Londres","Paris","Roma"], c:1, e:"A capital da França é Paris."},
  {p:"Rei da selva?", o:["Leão","Tigre","Elefante"], c:0, e:"O leão é considerado o rei da selva."},
  {p:"Descobridor do Brasil?", o:["Cabral","Colombo","Pedro II"], c:0, e:"Pedro Álvares Cabral descobriu o Brasil em 1500."},
  {p:"Satélite natural da Terra?", o:["Lua","Sol","Marte"], c:0, e:"A Lua é o satélite natural da Terra."},
  {p:"Quanto é 9+10?", o:["19","21","20"], c:0, e:"9 + 10 = 19."},
  {p:"Azul + Amarelo?", o:["Verde","Roxo","Laranja"], c:0, e:"Misturando azul e amarelo obtém-se verde."},
  {p:"Menor país do mundo?", o:["Vaticano","Mônaco","Malta"], c:0, e:"O Vaticano é o menor país do mundo."},
  {p:"Continente do Egito?", o:["África","Ásia","Europa"], c:0, e:"O Egito está na África."},
  {p:"Quem escreveu Dom Casmurro?", o:["Machado","Camões","Drummond"], c:0, e:"Machado de Assis escreveu Dom Casmurro."},
  {p:"Elemento químico da água?", o:["H2O","CO2","O2"], c:0, e:"A água é formada por H2O."},
  {p:"Segundos em um minuto?", o:["100","60","30"], c:1, e:"Um minuto tem 60 segundos."},
  {p:"Moeda dos EUA?", o:["Dólar","Euro","Real"], c:0, e:"A moeda dos EUA é o Dólar."}
];

// Entrar
function entrar(){
  const nome = document.getElementById("nome").value;
  if(!nome.trim()) return alert("Digite seu nome!");
  jogador = nome;
  document.getElementById("usuario").textContent = jogador;
  document.getElementById("login").classList.add("hidden");
  document.getElementById("menu").classList.remove("hidden");
}

// Menu
function mostrarRegras(){
  document.getElementById("menu").classList.add("hidden");
  document.getElementById("regras").classList.remove("hidden");
}
function voltarMenu(){
  document.getElementById("regras").classList.add("hidden");
  document.getElementById("menu").classList.remove("hidden");
}

// Quiz
function iniciarJogo(){
  document.getElementById("menu").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  pontos = 0;
  perguntaAtual = 0;
  atualizarQuiz();
}

function atualizarQuiz(){
  const pergunta = perguntas[perguntaAtual];
  document.getElementById("perguntaTexto").textContent = pergunta.p;
  const opcoesDiv = document.getElementById("opcoes");
  opcoesDiv.innerHTML = "";
  pergunta.o.forEach((op,i)=>{
    const btn = document.createElement("button");
    btn.textContent = op;
    btn.onclick = ()=> verificarResposta(i===pergunta.c);
    opcoesDiv.appendChild(btn);
  });
  document.getElementById("explicacao").classList.add("hidden");
}

function verificarResposta(correta){
  if(correta) alert("✅ Resposta certa!");
  else alert("❌ Resposta errada!");
  document.getElementById("pontos").textContent = ++pontos;
  document.getElementById("explicacao").textContent = perguntas[perguntaAtual].e;
  document.getElementById("explicacao").classList.remove("hidden");
  perguntaAtual++;
  if(perguntaAtual>=perguntas.length){
    alert("Fim do quiz! Pontos: "+pontos);
    atualizarRanking();
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("menu").classList.remove("hidden");
  }
}

function proximaPergunta(){
  if(perguntaAtual<perguntas.length) atualizarQuiz();
}

// Convite
function gerarLink(){
  const link = window.location.href + "?convidado=true";
  document.getElementById("linkConvite").textContent = "Link de convite: " + link;
}

// Ranking
function atualizarRanking(){
  const ranking = document.getElementById("ranking");
  const li = document.createElement("li");
  li.textContent = jogador+": "+pontos+" pontos";
  ranking.appendChild(li);
}
