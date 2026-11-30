import { seletor, observacoes } from "../dados/observacoes.js";
import pausa from "./pausa.js";

const areaTexto = document.getElementById("texto-observacoes");
const corpo = document.body;

export default async function animarTextoObservacoes(
    texto,
    tempoPausa,
    corOriginal
) {
    console.log("Entrou na função");

    corpo.style.backgroundColor = "black";

    const legenda = document.createElement("p");
    legenda.setAttribute("class", "legenda-alien");

    let texto_digitado = "";

    for (let letra of texto) {
        texto_digitado += letra;
        legenda.innerHTML = texto_digitado;
        areaTexto.append(legenda);
        await pausa(tempoPausa);
    }

    legenda.setAttribute(
        "class",
        "legenda-alien ativar-animacao-legenda-alien"
    );

    await pausa(2000);

    if (!observacoes.includes(texto)) {
        observacoes.push(texto);

        sessionStorage.setItem(
            "observacoes",
            JSON.stringify(observacoes)
        );

        adicionarObservacao(texto);
    }

    corpo.style.backgroundColor = corOriginal;

    console.log("Saiu da função");
}

function adicionarObservacao(texto) {
    const opcao = document.createElement("option");
    opcao.textContent = texto;
    seletor.append(opcao);
}
