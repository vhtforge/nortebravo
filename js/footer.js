// Get current year
document.getElementById("year").textContent = new Date().getFullYear();

// Generate menu QR
const qrContainer = document.getElementById("menu-qr");

if (qrContainer) {
    new QRCode(qrContainer, {
        text: window.location.href,
        width: 120,
        height: 120,
        colorDark: "#30251F",
        colorLight: "#F4E8D6",
        correctLevel: QRCode.CorrectLevel.H
    });
}
