const TRADUCOES = {
    pt: {
        botaoIdioma: "EN",
        interestsTitle: "Interesses",
        aboutTitle: "Sobre mim",
        aboutText: `Sou um estudante de ADS, buscando meu primeiro emprego na área de desenvolvimento web. Tenho experiência em HTML, CSS, JavaScript e Python, e estou sempre aprendendo novas tecnologias para aprimorar minhas habilidades.`,
        footerText: "&copy; 2026 - Desenvolvido por João Henrique",
        temaEscuro: "Modo escuro",
        temaClaro: "Modo claro",
    },
    en: {
        botaoIdioma: "PT",
        interestsTitle: "Interests",
        aboutTitle: "About Me",
        aboutText: `I am an ADS student looking for my first job in web development. I have experience with HTML, CSS, JavaScript, and Python, and I am always learning new technologies to improve my skills.`,
        footerText: "&copy; 2026 - Developed by João Henrique",
        temaEscuro: "Dark mode",
        temaClaro: "Light mode",
    },
};

const corpoPagina = document.body;
const botaoTema = document.querySelector("#btn-tema");
const botaoIdioma = document.querySelector("#btn-idioma");
const elementosTraduziveis = document.querySelectorAll("[data-i18n]");

const temaSalvo = localStorage.getItem("tema");
let modoEscuro =
    temaSalvo === "escuro" || temaSalvo === "claro"
        ? temaSalvo === "escuro"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;

const idiomaSalvo = localStorage.getItem("idioma");
let idiomaAtual = idiomaSalvo === "en" || idiomaSalvo === "pt" ? idiomaSalvo : "pt";

function atualizarInterface() {
    const textos = TRADUCOES[idiomaAtual];

    corpoPagina.classList.toggle("dark-mode", modoEscuro);
    document.documentElement.lang = idiomaAtual === "pt" ? "pt-br" : "en";

    if (botaoTema) {
        botaoTema.textContent = modoEscuro ? textos.temaClaro : textos.temaEscuro;
    }

    if (botaoIdioma) {
        botaoIdioma.textContent = textos.botaoIdioma;
    }

    elementosTraduziveis.forEach((elemento) => {
        const chave = elemento.dataset.i18n;
        if (!(chave in textos)) return;

        if (chave === "footerText") {
            elemento.innerHTML = textos[chave];
        } else {
            elemento.textContent = textos[chave];
        }
    });
}

botaoTema?.addEventListener("click", () => {
    modoEscuro = !modoEscuro;
    localStorage.setItem("tema", modoEscuro ? "escuro" : "claro");
    atualizarInterface();
});

botaoIdioma?.addEventListener("click", () => {
    idiomaAtual = idiomaAtual === "pt" ? "en" : "pt";
    localStorage.setItem("idioma", idiomaAtual);
    atualizarInterface();
});

// Sincroniza caso o utilizador mude o tema do sistema sem recarregar
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
    if (!localStorage.getItem("tema")) {
        modoEscuro = event.matches;
        atualizarInterface();
    }
});

atualizarInterface();