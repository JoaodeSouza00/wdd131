
const formulario = document.querySelector("#form-calculadora");

// Recuperar o histórico salvo no navegador
let historico = JSON.parse(localStorage.getItem("historico-calculos")) || [];

// Calcular as necessidades nutricionais
function calcularNecessidades(peso, nivel) {
    let fatorProteina;

    if (nivel === "iniciante") {
        fatorProteina = 1.6;
    } else if (nivel === "intermediario") {
        fatorProteina = 1.8;
    } else {
        fatorProteina = 2.0;
    }

    return {
        proteina: peso * fatorProteina,
        agua: (peso * 35) / 1000,
        creatina: "3 a 5 g/dia"
    };
}

// Formatar os resultados
function formatar(valor) {
    return valor.toLocaleString("pt-BR", {
        maximumFractionDigits: 1
    });
}

// Exibir o histórico na página
function renderizarHistorico() {
    const lista = document.querySelector("#lista-historico");
    const mensagem = document.querySelector("#historico-vazio");

    if (!lista || !mensagem) return;

    lista.innerHTML = "";

    mensagem.style.display = historico.length === 0 ? "block" : "none";

    historico.forEach(function (calculo) {
        const item = document.createElement("li");

        item.textContent =
            `${calculo.data} - ${calculo.peso} kg | ` +
            `Proteína: ${formatar(calculo.proteina)} g | ` +
            `Água: ${formatar(calculo.agua)} L`;

        lista.appendChild(item);
    });
}

// Salvar histórico no navegador
function salvarHistorico() {
    localStorage.setItem(
        "historico-calculos",
        JSON.stringify(historico)
    );
}

// Executar o cálculo ao enviar o formulário
if (formulario) {
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const altura = Number(document.querySelector("#altura").value);
        const peso = Number(document.querySelector("#peso").value);
        const idade = Number(document.querySelector("#idade").value);
        const nivel = document.querySelector("#nivel-treinamento").value;

        if (
            altura < 1 || altura > 2.5 ||
            peso < 20 || peso > 350 ||
            idade < 18 || idade > 100 ||
            nivel === ""
        ) {
            alert("Verifique os dados informados.");
            return;
        }

        const resultados = calcularNecessidades(peso, nivel);

        document.querySelector("#resultado-proteina").textContent =
            `${formatar(resultados.proteina)} g/dia`;

        document.querySelector("#resultado-agua").textContent =
            `${formatar(resultados.agua)} L/dia`;

        document.querySelector("#resultado-creatina").textContent =
            resultados.creatina;

        // Criar objeto com os dados do cálculo
        const novoCalculo = {
            altura: altura,
            peso: peso,
            idade: idade,
            nivel: nivel,
            proteina: resultados.proteina,
            agua: resultados.agua,
            data: new Date().toLocaleDateString("pt-BR")
        };

        historico.unshift(novoCalculo);

        // Manter somente os 10 cálculos mais recentes
        historico = historico.slice(0, 10);

        salvarHistorico();
        renderizarHistorico();
    });
}

// Limpar o histórico
const botaoLimpar = document.querySelector("#limpar-historico");

if (botaoLimpar) {
    botaoLimpar.addEventListener("click", function () {
        historico = [];
        salvarHistorico();
        renderizarHistorico();
    });
}

// Carregar o histórico ao abrir a página
renderizarHistorico();

// Menu de navegação
const botaoMenu = document.querySelector(".menu-hamburguer");
const menu = document.querySelector(".menu");

if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", function () {
        menu.classList.toggle("aberto");
    });
}
