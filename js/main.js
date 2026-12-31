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


    // Funciones de impresión exclusivas del menú
    const currentPage = window.location.pathname.split("/").pop();

    if (currentPage === "menu.html") {
        await loadScript("js/menu-pdf.js");
    }    

    
    initializeNavigation();
    setActiveNavigation();
    initializeCitySlideshow();
    initializeFeaturedDishes();
}


// Menú móvil
function initializeNavigation() {

    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("main-nav");

    // Abrir y cerrar menú con el botón
    toggle.addEventListener("click", () => {

        const isOpen = nav.classList.toggle("show");

        toggle.setAttribute("aria-expanded", isOpen);

        toggle.setAttribute(
            "aria-label",
            isOpen ? "Cerrar menú" : "Abrir menú"
        );
    });

    // Cerrar menú al desplazar la página
    window.addEventListener("scroll", () => {

        if (nav.classList.contains("show")) {

            nav.classList.remove("show");

            toggle.setAttribute("aria-expanded", "false");
            toggle.setAttribute("aria-label", "Abrir menú");

        }

    }, { passive: true });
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




// Cargar favoritos de la casa desde JSON
async function initializeFeaturedDishes() {

    const container = document.getElementById("featured-grid");

    // Si la página no tiene favoritos, no hacer nada
    if (!container) return;

    try {

        const response = await fetch("data/favoritos.json");

        if (!response.ok) {
            throw new Error("No se pudo cargar favoritos.json");
        }

        const dishes = await response.json();

        container.innerHTML = "";

        dishes.forEach((dish, index) => {

            const card = document.createElement("article");
            card.className = "dish-card";

            card.innerHTML = `
                <div class="dish-image dish-image-${index + 1}">
                    <img src="${dish.imagen}" alt="${dish.alt}">
                </div>

                <div class="dish-info">
                    <h3></h3>
                    <p></p>
                    <span class="dish-price"></span>
                </div>
            `;

            card.querySelector("h3").textContent = dish.nombre;
            card.querySelector("p").textContent = dish.descripcion;
            card.querySelector(".dish-price").textContent =
                `$${dish.precio}`;

            container.appendChild(card);

        });

    } catch (error) {
        console.error("Error al cargar los favoritos:", error);

        // Show fallback image if featured dishes cannot be loaded
        container.innerHTML = `
            <div class="featured-fallback">
                <img
                    src="images/gallery/home/favoritos-fallback.jpeg"
                    alt="Selección de platillos Norte Bravo">
            </div>
        `;

        container.querySelector(".featured-fallback").style.display = "block";
    }
}






// Ejecutar inicialización
initializePage().catch(console.error);
