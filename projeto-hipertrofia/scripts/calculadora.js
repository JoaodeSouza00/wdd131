
const formulario = document.querySelector("#form-calculadora");

if(formulario){



    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        // Capturar os valores dos campos
        const altura = Number(document.querySelector("#altura").value);
        const peso = Number(document.querySelector("#peso").value);
        const idade = Number(document.querySelector("#idade").value);
        const nivel = document.querySelector("#nivel-treinamento").value;

        // Validar os dados
        if (
            altura < 1 || altura > 2.5 ||
            peso < 20 || peso > 350 ||
            idade < 18 || idade > 100 ||
            nivel === ""
        ) {
            alert("Verifique os dados informados.");
            return;
        }

        // Definir o fator de proteína conforme o treinamento
        let fatorProteina;

        if (nivel === "iniciante") {
            fatorProteina = 1.6;
        } else if (nivel === "intermediario") {
            fatorProteina = 1.8;
        } else if (nivel === "avancado") {
            fatorProteina = 2.0;
        }

        // Calcular as necessidades estimadas
        const proteina = peso * fatorProteina;
        const agua = (peso * 35) / 1000;

        // Formatar os resultados
        const formatar = (valor) =>
            valor.toLocaleString("pt-BR", {
                maximumFractionDigits: 1
            });

        // Atualizar os resultados na página
        document.querySelector("#resultado-proteina").textContent =
            `${formatar(proteina)} g/dia`;

        document.querySelector("#resultado-agua").textContent =
            `${formatar(agua)} L/dia`;

        document.querySelector("#resultado-creatina").textContent =
            "3 a 5 g/dia";
    });
}
 /**Responsividade do menu */


const botaoMenu = document.querySelector(".menu-hamburguer");
const menu = document.querySelector(".menu");

botaoMenu.addEventListener("click", function () {
    menu.classList.toggle("aberto");
});
