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
        const stylesheet = new URL("css/variables.css", window.location.href).href;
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


                    .print-qr {
                        break-inside: avoid;
                        text-align: center;
                        margin-top: 30px;
                        padding-top: 15px;
                        border-top: 1px solid var(--color-border);
                    }

                    .print-qr p {
                        font-family: var(--font-primary);
                        font-size: 9px;
                        letter-spacing: 1.5px;
                        color: var(--color-text-secondary);
                        margin-bottom: 8px;
                    }

                    #print-menu-qr {
                        display: flex;
                        justify-content: center;
                    }

                    #print-menu-qr img {
                        width: 120px;
                        height: 120px;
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
        




        
        // Obtener contenedor del menú impreso
        const printContainer = printWindow.document.getElementById("print-menu");

        // Recorrer las categorías
        menuData.forEach(category => {

            const categoryElement = printWindow.document.createElement("section");
            categoryElement.className = "menu-category";

            // Nombre de categoría
            const title = printWindow.document.createElement("h2");
            title.textContent = category.category;
            categoryElement.appendChild(title);

            // Descripción de categoría
            if (category.description) {

                const description = printWindow.document.createElement("p");
                description.className = "category-description";
                description.textContent = category.description;

                categoryElement.appendChild(description);
            }

            // Nota especial de categoría
            if (category.note) {

                const note = printWindow.document.createElement("p");
                note.className = "category-note";
                note.textContent = category.note;

                categoryElement.appendChild(note);
            }

            // Recorrer platillos
            category.dishes.forEach(dish => {

                const dishElement = printWindow.document.createElement("article");
                dishElement.className = "dish";

                // Nombre y precio
                const heading = printWindow.document.createElement("div");
                heading.className = "dish-heading";

                const name = printWindow.document.createElement("span");
                name.textContent = dish.name;

                heading.appendChild(name);

                if (dish.price !== undefined) {

                    const price = printWindow.document.createElement("span");
                    price.textContent =
                        `${dish.pricePrefix || ""}$${dish.price}`;

                    heading.appendChild(price);
                }

                dishElement.appendChild(heading);

                // Porción
                if (dish.portion) {

                    const portion = printWindow.document.createElement("div");
                    portion.className = "dish-portion";
                    portion.textContent = dish.portion;

                    dishElement.appendChild(portion);
                }

                // Descripción del platillo
                if (dish.description) {

                    const detail = printWindow.document.createElement("p");
                    detail.className = "dish-description";
                    detail.textContent = dish.description;

                    dishElement.appendChild(detail);
                }

                categoryElement.appendChild(dishElement);

            });

            printContainer.appendChild(categoryElement);

            });
            

            // =================================
            // QR DEL MENÚ DIGITAL
            // =================================

            const printQR = printWindow.document.createElement("section");
            printQR.className = "print-qr";
            const qrTitle = printWindow.document.createElement("p");
            qrTitle.textContent = "CONSULTA NUESTRO MENÚ DIGITAL";
            const qrImage = printWindow.document.createElement("div");
            qrImage.id = "print-menu-qr";
            printQR.appendChild(qrTitle);
            printQR.appendChild(qrImage);
            printWindow.document.body.appendChild(printQR);

            // Generar QR del menú digital
            new QRCode(qrImage, {
                text: new URL("menu.html", window.location.href).href,
                width: 120,
                height: 120,
                colorDark: "#30251F",
                colorLight: "#FFFFFF",
                correctLevel: QRCode.CorrectLevel.H
                });    // Termina código QR


            // Esperar a que carguen las imágenes
            await Promise.all(
                Array.from(printWindow.document.images).map(img => {
                    if (img.complete) return Promise.resolve();
                    return new Promise(resolve => {
                        img.onload = resolve;
                        img.onerror = resolve;
                    });
                })
            );

            // Abrir diálogo de impresión
            printWindow.focus();
            printWindow.print();

        
        console.log("Marca cargada:", brandData);
        console.log("Categorías cargadas:", menuData.length);

    } catch (error) {

        console.error("Error al preparar la impresión:", error);

        alert("No fue posible preparar el menú para impresión.");

    }

}

// Inicializar
initializeMenuPrint();
