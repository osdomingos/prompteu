import pausa from "./pausa.js";
import aplicarCor, { claros, medios, escuros } from "./aplicarCor.js";

export default async function exibirTextoAssistente(elemento, textos, tempoPausa, pausaFinal) {
    const cor = aplicarCor(null, escuros);
    elemento.style.color = cor;

    for (let i = 0; i < textos.length; i++) {
        if (i == 0) {
            hablar(elemento, textos[0]);
        } else {
            const tamanho_texto = textos[i - 1].length;
            // setTimeout(() => hablar(textos[i]), tamanho_texto * 100);
            await pausa(tamanho_texto * tempoPausa);
            hablar(elemento, textos[i]);
        }
    }
    await pausa(pausaFinal);
}

function hablar(elemento, texto) {
    const frase = document.createElement("p");
    frase.setAttribute("class", "texto-assistente");
    frase.append(texto);
    elemento.append(frase);
};
