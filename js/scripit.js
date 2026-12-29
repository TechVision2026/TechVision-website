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











/* =========================
   FUNDO TECNOLÓGICO
   PARTICLES ENGINE
========================= */

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let width;
let height;

let particles = [];

const mouse = {
    x: null,
    y: null,
    radius: 140
};

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* =========================
   CONFIGURAÇÃO
========================= */

function resizeCanvas() {

    const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
    );

    createParticles();
}


/* =========================
   CRIAR PARTÍCULAS
========================= */

function createParticles() {

    particles = [];

    let quantity;

    if (width < 500) {
        quantity = 35;
    } else if (width < 900) {
        quantity = 65;
    } else {
        quantity = 105;
    }

    for (let i = 0; i < quantity; i++) {

        particles.push({

            x: Math.random() * width,
            y: Math.random() * height,

            size: Math.random() * 2 + 0.5,

            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,

            opacity: Math.random() * 0.7 + 0.2

        });

    }

}


/* =========================
   DESENHAR PARTÍCULAS
========================= */

function drawParticles() {

    ctx.clearRect(0, 0, width, height);

    particles.forEach(particle => {

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(
            0,
            190,
            255,
            ${particle.opacity}
        )`;

        ctx.shadowBlur = 12;
        ctx.shadowColor = "#008cff";

        ctx.fill();

        ctx.shadowBlur = 0;

    });

}


/* =========================
   CONECTAR PARTÍCULAS
========================= */

function connectParticles() {

    for (let i = 0; i < particles.length; i++) {

        for (let j = i + 1; j < particles.length; j++) {

            const p1 = particles[i];
            const p2 = particles[j];

            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;

            const distance = Math.sqrt(
                dx * dx + dy * dy
            );

            if (distance < 125) {

                const opacity = 1 - distance / 125;

                ctx.beginPath();

                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);

                ctx.strokeStyle =
                    `rgba(0, 140, 255, ${opacity * 0.22})`;

                ctx.lineWidth = 0.7;

                ctx.stroke();

            }

        }

    }

}


/* =========================
   INTERAÇÃO COM O RATO
========================= */

window.addEventListener("mousemove", event => {

    mouse.x = event.clientX;
    mouse.y = event.clientY;

});

window.addEventListener("mouseout", event => {

    if (!event.relatedTarget) {
        mouse.x = null;
        mouse.y = null;
    }

});


function mouseInteraction() {

    if (mouse.x === null || mouse.y === null) return;

    particles.forEach(particle => {

        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;

        const distance = Math.sqrt(
            dx * dx + dy * dy
        );

        if (distance < mouse.radius && distance > 0) {

            const force =
                (mouse.radius - distance) / mouse.radius;

            particle.x += (dx / distance) * force * 1.8;
            particle.y += (dy / distance) * force * 1.8;

        }

    });

}


/* =========================
   MOVIMENTO
========================= */

function updateParticles() {

    particles.forEach(particle => {

        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0 || particle.x > width) {
            particle.speedX *= -1;
        }

        if (particle.y < 0 || particle.y > height) {
            particle.speedY *= -1;
        }

    });

}


/* =========================
   ANIMAÇÃO PRINCIPAL
========================= */

function animate() {

    drawParticles();

    if (!reduceMotion) {
        updateParticles();
        mouseInteraction();
    }

    connectParticles();

    if (!reduceMotion) {
        requestAnimationFrame(animate);
    }

}


/* =========================
   INICIALIZAÇÃO
========================= */

resizeCanvas();

animate();

window.addEventListener("resize", resizeCanvas);

