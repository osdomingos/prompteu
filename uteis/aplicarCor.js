// export const escuros = [
//     "#043B4E", "#1B044E", "#4E042A", "#4E0E04",
//     "#4E2A04", "#4E3B04", "#484E04", "#044E14"
// ];

// export const claros = [
//     "#C0E5F2", "#CFC0F2", "#F2C0DA", "#F2C7C0",
//     "#F2DAC0", "#F2E5C0", "#EEF2C0", "#C0F2CB"
//   ];

// export const medios = [
//     "#059DD1", "#4505D1", "#D1056F", "#D12105",
//     "#D16F05", "#D19D05", "#C1D105", "#05D131"
// ];

export const escuros = [
    "#3a4318", "#856058", "#706681", "#785f03", "#39040e",
    "#350334", "#016aa1", "#786652", "#685721", "#4c594f",
    "#194f5b"
];

export const claros = [
    "#f1ea54", "#a3d2fe", "#b5e6eb", "#b5e6eb", "#b5e6eb",
    "#b2f5fe", "#f0e7ec", "#f7d0ff", "#e0f2b6", "#ebe790",
    "#b6b3c1", "#f098a5", "#94b1b1"
];

export const medios = [
    "#7eaa9d", "#81b1b1", "#b1aec1", "#f07587", "#97a2a8",
    "#818050", "#92754b", "#8294a2", "#8a736d"
];

export default function aplicarCor(tipo = null, tom, elemento = null) {
    const cor = tom[Math.floor(Math.random() * tom.length)];

    if (tipo == "fundo") {
        elemento.style.backgroundColor = cor;

        return cor;
    } else if (tipo == "texto") {
        elemento.style.color = cor;

        return cor;
    }

    return cor;
}
