import animarTextoObservacoes from "../uteis/animarTextoObservacoes.js";
// animarTextoObservacoes(texto, tempoPausa);
import aplicarCor, { escuros, claros, medios } from "../uteis/aplicarCor.js";
// aplicarCor(tipo, tom, elemento);
import exibirTextoAssistente from "../uteis/exibirTextoAssistente.js";
// exibirTextoAssistente(elemento, textos, tempoPausa, pausaFinal);
import limparTextoAssistente from "../uteis/limparTextoAssistente.js";
// limparTextoAssistente(elemento);
import pausa from "../uteis/pausa.js";
// const pausa = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
import { textosEuSouHumano, textosEuSouRobo, textosAlien1, textosSim, textosNao } from "../dados/textosCaptcha.js";
import { seletor, observacoes } from "../dados/observacoes.js";


const corpo = document.body;
const divCorpo = document.getElementById('corpo');
const humano = document.getElementById('seletor-captcha');
const captcha2 = document.getElementById("captcha");
const caixaCaptcha = document.getElementById('caixa-captcha2');
const assistente = document.getElementById('assistente');
const mensagem1 = document.getElementById('mensagem-1');
const mensagem1Sim = document.getElementById('mensagens-personalidade-sim');
const mensagem2Nao = document.getElementById('mensagens-personalidade-nao');
const traducao = document.getElementById('traducao');
const cabecasHumanas = document.getElementById('cabecas-humanas');
let robo;
let alien;

// cor do fundo é um pastel rosa tipo port it (hex: F5AECF)
corpo.style.backgroundColor = "#F5AECF";
const corFundo = "#F5AECF";
captcha2.style.color = "grey";
humano.addEventListener("click", euSouHumano);

async function euSouHumano() {
    console.log("**Eu sou humano**");
    humano.disabled = true;

    await animarTextoObservacoes("humanos lambem máquinas como acabei de fazer, assim mostram que são humanos", 70, corFundo);

    await exibirTextoAssistente(assistente, textosEuSouHumano, 80, 3500);
    await animarTextoObservacoes("675 anos, 214 dias, 21 horas, 37 minutos e 48 segundos", 30, corFundo);

    limparTextoAssistente(assistente);

    captcha2.innerText = "Eu sou robô";

    robo = document.getElementById('seletor-captcha');

    robo.disabled = false;
    robo.checked = false;

    humano.removeEventListener("click", euSouHumano);
    robo.addEventListener("click", euSouRobo);
}

async function euSouRobo() {
    console.log("**Eu sou robô**");

    robo.disabled = true;

    await exibirTextoAssistente(assistente, textosEuSouRobo, 80, 3000);

    await animarTextoObservacoes("os vivos se abrigam nos mortos. ambos emanam calor?", 70, corFundo);

    mensagem1.hidden = false;

    mensagem1Sim.addEventListener("click", sim);
    mensagem2Nao.addEventListener("click", nao);
};

async function sim() {
    limparTextoAssistente(assistente);

    mensagem1.hidden = true;

    await exibirTextoAssistente(assistente, textosSim, 70, 3000);

    criarCallAlien();
}

async function nao() {
    limparTextoAssistente(assistente);

    mensagem1.hidden = true;

    await exibirTextoAssistente(assistente, textosNao, 60, 3000);

    criarCallAlien();
}

function criarCallAlien() {
    alien = document.getElementById('seletor-captcha');

    robo.removeEventListener("click", euSouRobo);

    limparTextoAssistente(assistente);

    euSouAlien1();
}

async function euSouAlien1() {
    console.log("**Eu sou Alien**");

    captcha2.setAttribute("class", "alien");
    captcha2.innerText = "Eu sou alienígena";
    captcha2.style.fontWeight = "bolder";
    captcha2.style.color = `${aplicarCor(null, escuros)}`;

    await pausa(3000);

    await exibirTextoAssistente(assistente, textosAlien1, 70, 1000);

    // captcha2.style.color = 'grey';

    caixaCaptcha.hidden = false;

    const testeFluencia = document.getElementById("teste-fluencia");
    const botaoFluencia = document.getElementById("botao-fluencia");

    let cachorro = "";

    testeFluencia.addEventListener("change", (e) => {
        cachorro = e.target.value;
    });

    botaoFluencia.addEventListener("click", () => euSouAlien2(cachorro));
}

async function euSouAlien2(cachorro) {
    console.log("**Eu sou Alien (cont 1)**");

    limparTextoAssistente(assistente);

    caixaCaptcha.hidden = true;

    cachorro = cachorro.trim().toLowerCase();

    console.log(cachorro);

    let textoCachorro = "";

    if (cachorro == "cachorro" || cachorro == "cão" || cachorro == "cao" || cachorro == "cachorrinho") {
        textoCachorro = [
            "Isso!",
            "Um cachorrinho,",
            "o melhor amigo do homem.",
            "Você é ótimo em português humano,",
            "não tem necessidade de ficar envergonhado.",
            "Vou traduzir suas observações."
        ];
    } else {
        textoCachorro = [
            "Bem...",
            "Era um cachorro,",
            "o melhor amigo do homem.",
            `Não vejo nada de '${cachorro}' na imagem.`,
            "Como sou pró-ativo,",
            "vou traduzir suas observações."
        ];
    }

    await exibirTextoAssistente(assistente, textoCachorro, 70, 3000);

    traducao.hidden = false;
    captcha2.setAttribute("class", "texto-captcha");
    seletor.removeAttribute("class", "alien");
    seletor.setAttribute("class", "legenda-observacoes");
    await pausa(1267);
    traducao.hidden = true;

    const textoFinal = [
        "...",
        "Pronto! Pode clicar no menu ali em cima."
    ];

    await exibirTextoAssistente(assistente, textoFinal, 70, 0);

    seletor.addEventListener("click", async () => {
        await exibirTextoAssistente(assistente, ["😎", "Só mais uma coisa que preciso entender de você:"], 70, 0);
        const botao = document.createElement("button");
        const br = document.createElement("br");
        botao.innerText = "o quanto sabe deles?";
        botao.style.padding = "10px";
        divCorpo.append(br);
        divCorpo.append(botao);

        botao.addEventListener("click", () => quantoSabeDeles(botao, br));
    }, { once: true });
}

async function quantoSabeDeles(botao, br) {
    console.log("O quanto sabe deles?");

    botao.remove();
    br.remove();
    divCorpo.hidden = true;

    const principal = document.getElementById('main');
    const cabeca1 = document.getElementById("cabeca-img1");
    const cabeca2 = document.getElementById("cabeca-img2");
    const cabeca3 = document.getElementById("cabeca-img3");
    const cabeca4 = document.getElementById("cabeca-img4");
    const cabeca5 = document.getElementById("cabeca-img5");
    const cabeca6 = document.getElementById("cabeca-img6");
    const cabeca7 = document.getElementById("cabeca-img7");
    const cabeca8 = document.getElementById("cabeca-img8");
    const cabeca9 = document.getElementById("cabeca-img9");
    const cabecasElemento = [
        cabeca1, cabeca2, cabeca3, cabeca4, cabeca5, cabeca6, cabeca7, cabeca8, cabeca9
    ];
    const observacoesCabeca = [
        "o rosto humano é uma parte com relevos em um cotoco",
        "humanos iguais a máquinas?",
        "humanos/prompteu/máquina/assistente falam muito/sequencialmente",
        "máquina aperta/lambe sua pele pra virar: eu sou robô",
        "máquinas-humanas se erguem como árvores para a radiação da estrela mas a estrela tá ali e mesmo assim morreram: burros",
        "comem e cagam pelo mesmo lugar, como nós/eu/eles",
        "humano é menos bonito/majestoso/funcional que as espécies triunfadas",
        "humano aperta/lambe sua pele pra virar: eu sou humano",
        "humano perde o rosto quando a máquina morre"
    ];

    principal.hidden = true;
    cabecasHumanas.hidden = false;

    for (let i = 0; i < cabecasElemento.length; i++) {
        cabecasElemento[i].addEventListener("click", async () => cabecas(cabecasElemento[i], observacoesCabeca[i]), { once: true });
    }
}

async function cabecas(elemento, observacao) {
    console.log("Observação recebida:", observacao);
    cabecasHumanas.style.pointerEvents = "none";

    await animarTextoObservacoes(observacao, 50, corFundo);

    cabecasHumanas.style.pointerEvents = "auto";

    // ADICIONAR ANIMAÇÃO!!!
    elemento.style.border = "none";
    elemento.style.opacity = 0;

    const verificar = document.getElementById("verificar");
    verificar.addEventListener("click", () => {
        window.location.href = "../mefaledevc/mefaledevc.html";
    }, { once: true });
}

export default corFundo;
