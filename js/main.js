// =================================
// NORTE BRAVO - FUNCIONES GENERALES
// =================================


// Cargar componentes HTML
async function loadComponent(id, file) {

    const response = await fetch(file);

    if (!response.ok) {
        throw new Error(`No se pudo cargar: ${file}`);
    }

    const content = await response.text();

    document.getElementById(id).innerHTML = content;

    // Inicializar funciones del footer
    if (id === "site-footer") {

        // Cargar biblioteca QR
        await loadScript("js/qrcode.min.js");

        // Cargar funciones del footer
        await loadScript("js/footer.js");

    }
}


// Cargar archivos JavaScript dinámicamente
function loadScript(file) {

    return new Promise((resolve, reject) => {

        const script = document.createElement("script");

        script.src = file;

        script.onload = resolve;
        script.onerror = () => reject(
            new Error(`No se pudo cargar: ${file}`)
        );

        document.body.appendChild(script);

    });

}


// Inicializar página
async function initializePage() {

    await loadComponent(
        "site-header",
        "components/header.html"
    );

    await loadComponent(
        "site-footer",
        "components/footer.html"
    );

    initializeNavigation();
    setActiveNavigation();
}


// Menú móvil
function initializeNavigation() {

    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("main-nav");

    toggle.addEventListener("click", () => {

        const isOpen = nav.classList.toggle("show");

        toggle.setAttribute("aria-expanded", isOpen);

        toggle.setAttribute(
            "aria-label",
            isOpen ? "Cerrar menú" : "Abrir menú"
        );
    });
}


// Identificar la página actual
function setActiveNavigation() {

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    const links = document.querySelectorAll(".nav-link");

    links.forEach(link => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {

            link.classList.add("active");

        } else {

            link.classList.remove("active");

        }

    });
}


// Carrusel de fotografías de Contacto
function initializeCitySlideshow() {

    const slides = document.querySelectorAll(".city-slide");

    if (slides.length < 2) return;

    let currentSlide = 0;

    setInterval(() => {

        slides[currentSlide].classList.remove("active");

        currentSlide = (currentSlide + 1) % slides.length;

        slides[currentSlide].classList.add("active");

    }, 5000);

}


// Ejecutar inicialización
initializePage().catch(console.error);
initializeNavigation();
setActiveNavigation();
initializeCitySlideshow();
