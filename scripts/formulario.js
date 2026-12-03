const anoAtual = document.querySelector("#anoatual");
const ultimaModificacao = document.querySelector("#ultimaModificacao");

anoAtual.textContent = new Date().getFullYear();

ultimaModificacao.textContent = `Última modificação: ${document.lastModified}`;




const produtos = [
    {
        id: "fc-1888",
        nome: "Capacitor De Fluxo",
        classificacaomedia: 4.5
    },
    {
        id: "fc-2050",
        nome: "Fios Elétricos",
        classificacaomedia: 4.7
    },
    {
        id: "fs-1987",
        nome: "Circuitos De Tempo",
        classificacaomedia: 3.5
    },
    {
        id: "ac-2000",
        nome: "Reator De Baixa Tensão",
        classificacaomedia: 3.9
    },
    {
        id: "jj-1969",
        nome: "Equalizador De Distorção",
        classificacaomedia: 5.0
    }
];

const campoProduto = document.querySelector("#produto");

produtos.forEach((produto) => {
    const opcao = document.createElement("option");

    opcao.value = produto.id;
    opcao.textContent = produto.nome;

    campoProduto.appendChild(opcao);
});


const classificacoes = document.querySelectorAll(
    'input[name="classificacao"]'
);

classificacoes.forEach((radio) => {
    radio.addEventListener("invalid", () => {
        radio.setCustomValidity(
            "Por favor, selecione uma classificação."
        );
    });

    radio.addEventListener("change", () => {
        radio.setCustomValidity("");
    });
});