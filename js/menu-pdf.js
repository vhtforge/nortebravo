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

        console.log("Marca cargada:", brandData);
        console.log("Categorías cargadas:", menuData.length);

    } catch (error) {

        console.error("Error al preparar la impresión:", error);

        alert("No fue posible preparar el menú para impresión.");

    }

}

// Inicializar
initializeMenuPrint();
