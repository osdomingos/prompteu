const corpo = document.body;

const areaRelatorios =
    document.getElementById("principal") ??
    document.getElementById("corpo");

const relatorioAssistente = document.getElementById("relatorio-assistente");
const relatorioAlien = document.getElementById("relatorio-alien");

const observacoes = JSON.parse(
    sessionStorage.getItem("observacoes") ?? "[]"
);

const jogador = JSON.parse(sessionStorage.getItem("jogador"));

corpo.style.backgroundColor = "#ADE1F7";

// Organiza os relatórios um abaixo do outro.
areaRelatorios.style.flexDirection = "column";
areaRelatorios.style.gap = "40px";

for (const relatorio of [relatorioAssistente, relatorioAlien]) {
    relatorio.style.width = "80vw";
    relatorio.style.lineHeight = "30px";
    relatorio.style.whiteSpace = "normal";
    relatorio.style.overflowWrap = "anywhere";
}

relatorioAssistente.classList.add("legenda-observacoes");

relatorioAssistente.style.position = "static";
relatorioAssistente.style.color = "darkslategray";

if (jogador) {
    const listarCaracteristicas = jogador.caracteristicas.join(", ");

    let descricaoQualidades;

    if (jogador.caracteristicas.length === 0) {
        descricaoQualidades = "Não informou nenhuma característica.";
    } else if (jogador.caracteristicas.length <= 3) {
        descricaoQualidades =
            `Não tem muitas qualidades, pelo que soube, mas cito: ${listarCaracteristicas} [sic].`;
    } else {
        descricaoQualidades =
            `É muito qualificado, tendo como características (listo): ${listarCaracteristicas}, etc.`;
    }

    const idade = jogador.idade <= 10
        ? "claramente não sabe contar"
        : "bastante novo na escala do universo";

    const clima = jogador.clima > 80 || jogador.clima < 20
        ? "terrível"
        : "agradável";

    relatorioAssistente.textContent = `${jogador.nome}.

Uma companhia agradável até. Veio de ${jogador.planeta}, planeta de um clima ${clima}, cujas coordenadas são ${jogador.coordenadas}.

De pele ${jogador.pele} e com idade de ${jogador.idade} anos, ${idade}...

Achou a Terra, segundo as próprias palavras: "${jogador.achouTerra}".

${descricaoQualidades}

Me passou o e-mail: ${jogador.email}, mas acho que mentiu.

Mesmo assim, espero que um dia se encontrem. Foi úmido enquanto durou.`;
} else {
    relatorioAssistente.textContent = "Os dados do alien não foram encontrados.";
}

relatorioAlien.style.color = "#C76E00";
relatorioAlien.setAttribute("class", "legenda-observacoes");
relatorioAlien.style.position = "static";
relatorioAlien.textContent = observacoes.join(" ");
