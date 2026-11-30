import { seletor, observacoes } from "../dados/observacoes.js";

const corpo = document.body;
const formulario = document.querySelector("#formulario form");
const observacoeshtml = document.getElementById("observacoes");
const pele = document.getElementById("pele");
const planeta = document.getElementById("planeta");
const data = document.getElementById("data");
const bioluminescencia = document.getElementById("bioluminescencia");
const peleTransparente = document.getElementById("pele-transparente");
const mudancaDeCor = document.getElementById("mudanca-de-cor");
const exoesqueleto = document.getElementById("exoesqueleto");
const corpoGelatinoso = document.getElementById("corpo-gelatinoso");
const corpoSegmentado = document.getElementById("corpo-segmentado");
const simetriaRadial = document.getElementById("simetria-radial");
const membrosRetrateis = document.getElementById("membros-retrateis");
const tentaculos = document.getElementById("tentaculos");
const multiplosOlhos = document.getElementById("multiplos-olhos");
const visaoInfravermelha = document.getElementById("visao-infravermelha");
const percepcaoMagnetica = document.getElementById("percepcao-magnetica");
const ecolocalizacao = document.getElementById("ecolocalizacao");
const respiracaoCutanea = document.getElementById("respiracao-cutanea");
const respiracaoAquatica = document.getElementById("respiracao-aquatica");
const fotossintese = document.getElementById("fotossintese");
const alimentacaoMineral = document.getElementById("alimentacao-mineral");
const metabolismoLento = document.getElementById("metabolismo-lento");
const hibernacaoProlongada = document.getElementById("hibernacao-prolongada");
const regeneracaoDeMembros = document.getElementById("regeneracao-de-membros");
const reproducaoAssexuada = document.getElementById("reproducao-assexuada");
const hermafroditismo = document.getElementById("hermafroditismo");
const memoriaColetiva = document.getElementById("memoria-coletiva");
const comunicacaoQuimica = document.getElementById("comunicacao-quimica");
const comunicacaoLuminosa = document.getElementById("comunicacao-luminosa");
const mimetismoAmbiental = document.getElementById("mimetismo-ambiental");
const simbioseObrigatoria = document.getElementById("simbiose-obrigatoria");
const sistemaNervosoDistribuido = document.getElementById("sistema-nervoso-distribuido");
const corpoParcialmenteGasoso = document.getElementById("corpo-parcialmente-gasoso");
const resistenciaAoVacuo = document.getElementById("resistencia-ao-vacuo");
const email = document.getElementById("email");
const clima = document.getElementById("clima");
const semana = document.getElementById("semana");
const nome = document.getElementById("nome");
const aniversario = document.getElementById("aniversario");
const dataHora = document.getElementById("data-hora");
const busca = document.getElementById("busca");
const hora = document.getElementById("hora");
const coordenadas = document.getElementById("coordenadas");

// cor do fundo é um verdinho pastel hex: C4EDA8
corpo.style.backgroundColor = "#C4EDA8";
seletor.removeAttribute("class", "alien");
seletor.setAttribute("class", "legenda-observacoes");

class Alien {
    constructor(nome, pele, planeta, clima, caracteristicas, idade, email, data, achouTerra, coordenadas) {
        this.nome = nome;
        this.pele = pele;
        this.planeta = planeta;
        this.clima = clima;
        this.caracteristicas = caracteristicas;
        this.idade = idade;
        this.email = email;
        this.data = data;
        this.achouTerra = achouTerra;
        this.coordenadas = coordenadas;
        this.observacoes = observacoes;
    }
}

const dataReferencia = new Date();

dataReferencia.setFullYear(dataReferencia.getFullYear() + 675);
dataReferencia.setDate(dataReferencia.getDate() + 214);
dataReferencia.setHours(dataReferencia.getHours() + 21, dataReferencia.getMinutes() + 37, dataReferencia.getSeconds() + 48, 0);

function doisDigitos(numero) {
    return String(numero).padStart(2, "0");
}

const dataEsperada = [
    String(dataReferencia.getFullYear()).padStart(4, "0"),
    doisDigitos(dataReferencia.getMonth() + 1),
    doisDigitos(dataReferencia.getDate())].join("-");

const horaEsperada = [
    doisDigitos(dataReferencia.getHours()),
    doisDigitos(dataReferencia.getMinutes())
].join(":");

const dataHoraEsperada = `${dataEsperada}T${horaEsperada}`;

let jogador;

formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    criarPersonagemJogador();
});

function criarPersonagemJogador() {
    const [anoNascimento, mesNascimento] = aniversario.value.split("-").map(Number);

    const hoje = new Date();

    let idade = hoje.getFullYear() - anoNascimento;

    if (hoje.getMonth() + 1 < mesNascimento) {
        idade--;
    }

    const caracteristicas = Array.from(
        formulario.querySelectorAll('input[type="checkbox"]:checked'),
        (campo) => campo.value.toLowerCase().trim()
    );

    const acertouData = data.value === dataEsperada || dataHora.value.slice(0, 16) === dataHoraEsperada || hora.value.slice(0, 5) === horaEsperada;

    //revizar o que precisa mesmo ser salvo
    jogador = new Alien(
        nome.value.trim(),
        pele.value,
        planeta.value.trim(),
        clima.valueAsNumber,
        caracteristicas,
        idade,
        email.value.trim(),
        acertouData,
        busca.value.trim(),
        coordenadas.value.trim()
    );

    sessionStorage.setItem(
        "jogador",
        JSON.stringify(jogador)
    );

    console.log("Jogador criado:", jogador);

    window.location.href = "../masantes/termosdecondicoes.html";
}

export { jogador as default };


