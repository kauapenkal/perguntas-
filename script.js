const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: ". Normalmente, quantos litros de sangue uma pessoa tem? Em média, quantos são retirados numa doação de sangue?",
        alternativas: [
            {
                texto: "Tem entre 4 a 6 litros. São retirados 450 mililitros",
                afirmacao: "Correto "
            },
            {
                texto: "Tem 0,5 litros. São retirados 0,5 litros",
                afirmacao: "Errado"
            }
        ]
    },
    {
        enunciado: " Qual a montanha mais alta do mundo?",
        alternativas: [
            {
                texto: " Monte Everest",
                afirmacao: "Correto"
            },
            {
                texto: "Monte Chimborazo",
                afirmacao: "Errado"
            }
        ]
    },
    {
        enunciado: "Onde se localiza Machu Picchu?",
        alternativas: [
            {
                texto: "Colômbia",
                afirmacao: "Errado"
            },
            {
                texto: "Peru",
                afirmacao: "Correto"
            }
        ]
    },
    {
        enunciado: "Que país tem o formato de uma bota?",
        alternativas: [
            {
                texto: "Itália",
                afirmacao: "Correto"
            },
            {
                texto: " Brasil",
                afirmacao: "Errado"
            }
        ]
    },
    {
        enunciado: "Quem inventou a lâmpada?",
        alternativas: [
            {
                texto: "Thomas Edison",
                afirmacao: "Correto"
            },
            {
                texto: "Santos Dumont",
                afirmacao: "Errado "
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = ".";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();