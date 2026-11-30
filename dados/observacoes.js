const dadosSalvos = sessionStorage.getItem("observacoes");

let observacoes = dadosSalvos
    ? [...new Set(JSON.parse(dadosSalvos))]
    : ["observações"];

sessionStorage.setItem(
    "observacoes",
    JSON.stringify(observacoes)
);

const menuObservacoes = document.getElementById("observacoes");
const seletor = document.createElement("select");

menuObservacoes.append(seletor);
seletor.setAttribute("class", "alien");
seletor.name = "observações";

for (let observacao of observacoes) {
    const opcao = document.createElement("option");
    opcao.textContent = observacao;
    seletor.append(opcao);
}

export { menuObservacoes, seletor, observacoes };
