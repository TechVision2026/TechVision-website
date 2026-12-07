 // ============================================
// 0. MENU LATERAL RESPONSIVO
// ============================================

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
    const menuIcon = menuToggle.querySelector("i");

    function abrirMenu() {
        navbar.classList.add("open");
        document.body.classList.add("menu-open");
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Fechar menu");
        if (menuIcon) {
            menuIcon.classList.remove("fa-bars");
            menuIcon.classList.add("fa-xmark");
        }
    }

    function fecharMenu() {
        navbar.classList.remove("open");
        document.body.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
        if (menuIcon) {
            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");
        }
    }

    menuToggle.addEventListener("click", function () {
        navbar.classList.contains("open") ? fecharMenu() : abrirMenu();
    });

    navbar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", fecharMenu);
    });

    document.addEventListener("click", function (event) {
        if (navbar.classList.contains("open") &&
            !navbar.contains(event.target) &&
            !menuToggle.contains(event.target)) {
            fecharMenu();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && navbar.classList.contains("open")) {
            fecharMenu();
            menuToggle.focus();
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 800) fecharMenu();
    });
}

 // ============================================
// TECHVISION - JAVASCRIPT PRINCIPAL
// ============================================


// 1. ATUALIZAR ANO AUTOMATICAMENTE

const ano = document.getElementById("ano");

if (ano) {
    ano.textContent = new Date().getFullYear();
}


// ============================================
// 2. INICIALIZAR EMAILJS
// ============================================

emailjs.init({
    publicKey: "_HHdrr6x7T-TQF-Es"
});


// ============================================
// 3. FORMULÁRIO DE CONTACTO
// ============================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const sendBtn = document.getElementById("sendBtn");
    const formStatus = document.getElementById("formStatus");

    contactForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        // Validar formulário
        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        // Bloquear botão durante o envio
        sendBtn.disabled = true;
        sendBtn.innerHTML = 'A enviar... <i class="fa-solid fa-spinner"></i>';

        formStatus.textContent = "Estamos a enviar a tua mensagem...";
        formStatus.style.color = "#174ea6";

        try {

            // Enviar formulário através do EmailJS
            const resposta = await emailjs.sendForm(
                "service_9j2ji0i",
                "template_2q8zt2d",
                contactForm
            );

            console.log("Mensagem enviada:", resposta);

            // Confirmar sucesso
            formStatus.textContent =
                "Mensagem enviada com sucesso! A equipa TECHVISION entrará em contacto.";

            formStatus.style.color = "green";

            // Limpar formulário
            contactForm.reset();

        } catch (erro) {

            console.error("Erro ao enviar mensagem:", erro);

            formStatus.textContent =
                "Não foi possível enviar a mensagem. Verifica a ligação à Internet e tenta novamente.";

            formStatus.style.color = "red";

        } finally {

            // Reativar botão
            sendBtn.disabled = false;

            sendBtn.innerHTML =
                'Enviar mensagem <i class="fa-solid fa-arrow-right"></i>';

        }

    });

}


// ============================================
// 4. FECHAR MENSAGENS DE ESTADO AO EDITAR
// ============================================

const campos = document.querySelectorAll(
    "#contactForm input, #contactForm textarea, #contactForm select"
);

campos.forEach(campo => {

    campo.addEventListener("input", () => {

        const status = document.getElementById("formStatus");

        if (status) {
            status.textContent =
                "Preencha os campos e envie a sua mensagem.";
            status.style.color = "";
        }

    });

    campo.addEventListener("change", () => {

        const status = document.getElementById("formStatus");

        if (status) {
            status.textContent =
                "Preencha os campos e envie a sua mensagem.";
            status.style.color = "";
        }

    });

});