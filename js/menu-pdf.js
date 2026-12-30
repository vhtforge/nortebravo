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

}


// Inicializar
initializeMenuPrint();
