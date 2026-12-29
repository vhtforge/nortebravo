// Get current year
document.getElementById("year").textContent = new Date().getFullYear();

// Generate menu QR
const qrContainer = document.getElementById("menu-qr");

if (qrContainer) {
    new QRCode(qrContainer, {
        text: new URL("menu.html", window.location.href).href,
        width: 120,
        height: 120,
        colorDark: "#30251F",
        colorLight: "#F4E8D6",
        correctLevel: QRCode.CorrectLevel.H
    });
}
