import exibirTextoAssistente from "../uteis/exibirTextoAssistente.js";
import pausa from "../uteis/pausa.js";

const corpo = document.body;
const imagensnuvem = document.getElementById("imagens-nuvem");
const assistente = document.getElementById("assistente");

const observacoes = JSON.parse(
    sessionStorage.getItem("observacoes") ?? "[]"
);

const imagens = [];

const legendas = [
    "#folguei",
    "#diadefolga",
    "#folgamerecida",
    "#minhafolganinguémmexe",
    "#plantãodesofá",
    "#expedienteencerrado",
    "#pontobatido",
    "#fecheionotebook",
    "#silencieionotificações",
    "#desativeioalarme",
    "#hojeomeutrabalhoédescansar",
    "#descansosemjustificativa",
    "#nãovourenderhoje",
    "#produtividadezero",
    "#nenhumametaprahoje",
    "#ociosocomsucesso",
    "#direitoaotédio",
    "#fazendonadacomvontade",
    "#agendaembranco",
    "#compromissocomacama",
    "#maisumcochilo",
    "#dormireiportodosnós",
    "#bomdiasódepoisdomeiodia",
    "#meuedredommeentende",
    "#cafésempressa",
    "#pijamaodiainteiro",
    "#hojenãotiropijama",
    "#sofámechamou",
    "#deixaeudescansar",
    "#umapausadetudo",
    "#sumiporqueestoudeférias",
    "#respondodepoisdasférias",
    "#fériascomdinheiroousem",
    "#viajeinofiado",
    "#partiupraia",
    "#partiuestrada",
    "#malapronta",
    "#passagemsódeida",
    "#semroteiro",
    "#destinodesconhecido",
    "#voltarnãoestánosplanos",
    "#queriamoraraqui",
    "#últimodiadeférias",
    "#penúltimomergulho",
    "#sómaisumdiaaqui",
    "#saudadesdasprópriasférias",
    "#minhacabeçacontinuadeférias",
    "#volteimasnãovoltei",
    "#contagemregressivaprasférias",
    "#trabalhandoprapodersumir",
    "#vésperadeferiado",
    "#feriadonaterça",
    "#segundaeuemendo",
    "#feriadonaquinta",
    "#sextaéponte",
    "#calendárioabençoado",
    "#esseferiadomesalvou",
    "#feriadosemplanos",
    "#feriadonacama",
    "#quatrodiasdepaz",
    "#sextafeirasualinda",
    "#sábadoàvista",
    "#hojeanoitepromete",
    "#partiubloquinho",
    "#carnavalizou",
    "#sóvoltodepoisdocarnaval",
    "#últimasaideira",
    "#depoisdessaeuvou",
    "#chegueicomodiaclaro",
    "#amanhãéproblemadoeudeamanhã",
    "#domingoànoite",
    "#síndromedofantástico",
    "#ouviavinhetaetravei",
    "#tristezasemexplicação",
    "#nãodeixaodomingoacabar",
    "#desaceleraesserelógio",
    "#faltoudomingonodomingo",
    "#segundaquemeaguarde",
    "#mentiraeuqueaguardo",
    "#atéapróximasexta"
];

for (let i = 1; i <= 403; i++) {
    const imagem = document.createElement("img");

    imagem.src = `../assets/imagens/dados/${i}.webp`;
    imagem.loading = "lazy";

    imagens.push(imagem);
}

const textos = [
    "Obrigado pela sua colaboração!",
    "E por permitir que seus dados sejam enviados pelo espaço via ondas de rádio usando o sol como superamplificador.",
    "É bom ler documentos antes de assinar.",
    "Sem mais delongas, aqui o que consegui recuperar de Prompteu da nuvem:"
];

corpo.style.backgroundColor = "#FFF7AB";

await exibirTextoAssistente(assistente, textos, 50, 2000);
await pausa(4529);

observacoes.push("humanos/prompteu mortos vão pra nuvem.");
observacoes.push("continuam congregando/rezando/mijando?");
observacoes.push("o que rezam, me diz máquina, o que rezam?");
observacoes.push("nós/eu/eles precisam de nuvem.");

let zindex = 2;

const conjuntos = [];

// IMAGENS
for (const imagem of imagens) {
    await pausa(Math.floor(Math.random() * 600));

    imagem.loading = "eager";
    await imagem.decode();

    const escala = (Math.floor(Math.random() * 21) + 65) / 100;
    const conjunto = document.createElement("figure");

    conjunto.style.position = "fixed";
    conjunto.style.margin = "0";
    conjunto.style.width = `${imagem.naturalWidth * escala}px`;
    conjunto.style.zIndex = zindex++;

    imagem.style.display = "block";
    imagem.style.width = "100%";
    imagem.style.height = "auto";

    conjunto.append(imagem);
    imagensnuvem.append(conjunto);

    const margem = 100;

    const esquerda = Math.random() *
        (window.innerWidth - conjunto.offsetWidth + margem * 2) - margem;

    const cima = Math.random() *
        (window.innerHeight - conjunto.offsetHeight + margem * 2) - margem;

    conjunto.style.left = `${esquerda}px`;
    conjunto.style.top = `${cima}px`;

    conjuntos.push(conjunto);
}

//legnedas
for (const texto of legendas) {
    await pausa(Math.floor(Math.random() * 500));

    const legenda = document.createElement("p");

    legenda.textContent = texto;

    legenda.style.position = "fixed";
    legenda.style.margin = "0";
    legenda.style.color = "white";
    legenda.style.fontWeight = "bolder";
    legenda.style.zIndex = zindex++;

    imagensnuvem.append(legenda);

    const esquerda = Math.random() * Math.max(0, window.innerWidth - legenda.offsetWidth);

    const cima = Math.random() * Math.max(0, window.innerHeight - legenda.offsetHeight);

    legenda.style.left = `${esquerda}px`;
    legenda.style.top = `${cima}px`;

    observacoes.push(texto);
}


console.log(observacoes);

sessionStorage.setItem("observacoes", JSON.stringify(observacoes));

window.location.href = "../conclusoesdeambasaspartes/oquedizadatdatdatdatdtatdtatdta.html";



