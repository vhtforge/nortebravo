// =================================
// NORTE BRAVO - IMPRESIÓN DEL MENÚ
// =================================

function initializeMenuPrint() {

    const qrContainer = document.getElementById("menu-qr");

    if (!qrContainer) return;

    // El clic sobre el QR abre la versión de impresión
    qrContainer.addEventListener("click", prepareMenuForPrint);

}


// Preparar menú para impresión
async function prepareMenuForPrint() {

    console.log("Preparando menú para impresión...");

    try {

        const [brandResponse, menuResponse] = await Promise.all([
            fetch("data/brand.json"),
            fetch("data/menu.json")
        ]);

        if (!brandResponse.ok || !menuResponse.ok) {
            throw new Error("No se pudieron cargar los archivos JSON.");
        }

        const brandData = await brandResponse.json();
        const menuData = await menuResponse.json();



        // Crear ventana de impresión
        const printWindow = window.open("", "_blank");

        if (!printWindow) {
            throw new Error("El navegador bloqueó la ventana de impresión.");
        }

        // Rutas de recursos del sitio
        const stylesheet = new URL("css/styles.css", window.location.href).href;
        const emblem = new URL("images/logo/logo_m.png", window.location.href).href;
        const wordmark = new URL("images/logo/wordmark_xs.png", window.location.href).href;

        // Construir documento de impresión
        printWindow.document.write(`
            <!DOCTYPE html>
            <html lang="es">

            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">

                <title>Menú | ${brandData.nombre}</title>

                <link rel="stylesheet" href="${stylesheet}">

                <style>
                    @page {
                        size: letter portrait;
                        margin: 15mm;
                    }

                    * {
                        box-sizing: border-box;
                    }

                    body {
                        margin: 0;
                        background: var(--color-white);
                        color: var(--color-dark);
                        font-family: var(--font-primary);
                    }

                    .print-header {
                        text-align: center;
                        margin-bottom: 35px;
                        padding-bottom: 20px;
                        border-bottom: 1px solid var(--color-copper);
                    }

                    .print-emblem {
                        width: 75px;
                        display: block;
                        margin: 0 auto 8px;
                    }

                    .print-wordmark {
                        width: 190px;
                        display: block;
                        margin: 0 auto 10px;
                    }

                    .print-description {
                        font-size: 11px;
                        letter-spacing: 3px;
                    }

                    .print-motto {
                        font-family: var(--font-secondary);
                        font-style: italic;
                        font-size: 13px;
                        color: var(--color-olive);
                        margin-top: 12px;
                    }

                    .menu-columns {
                        column-count: 2;
                        column-gap: 30px;
                    }

                    .menu-category {
                        break-inside: avoid;
                        margin-bottom: 24px;
                    }

                    .menu-category h2 {
                        font-family: var(--font-secondary);
                        font-size: 19px;
                        color: var(--color-terracotta);
                        margin: 0 0 5px;
                    }

                    .category-description {
                        font-size: 11px;
                        margin: 0 0 10px;
                    }

                    .category-note {
                        font-size: 10px;
                        font-style: italic;
                        color: var(--color-olive);
                        margin-bottom: 12px;
                    }

                    .dish {
                        margin-bottom: 12px;
                        break-inside: avoid;
                    }

                    .dish-heading {
                        display: flex;
                        justify-content: space-between;
                        gap: 10px;
                        font-size: 12px;
                        font-weight: bold;
                    }

                    .dish-description {
                        font-size: 10px;
                        line-height: 1.4;
                        margin: 3px 0 0;
                    }

                    .dish-portion {
                        font-size: 10px;
                        color: var(--color-olive);
                        margin-top: 3px;
                    }
                </style>

            </head>

            <body>

                <header class="print-header">

                    <img
                        class="print-emblem"
                        src="${emblem}"
                        alt="Emblema Norte Bravo">

                    <img
                        class="print-wordmark"
                        src="${wordmark}"
                        alt="Norte Bravo">

                    <div class="print-description">
                        ${brandData.descripcion}
                    </div>

                    <p class="print-motto">
                        ${brandData.motto}
                    </p>

                </header>

                <main class="menu-columns" id="print-menu"></main>

            </body>

            </html>
        `);

        printWindow.document.close();
        
        
        
        console.log("Marca cargada:", brandData);
        console.log("Categorías cargadas:", menuData.length);

    } catch (error) {

        console.error("Error al preparar la impresión:", error);

        alert("No fue posible preparar el menú para impresión.");

    }

}

// Inicializar
initializeMenuPrint();
