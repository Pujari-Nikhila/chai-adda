
let cart = [];

function addToCart(name, price) {
    cart.push({ name: name, price: price });

    alert(name + " added to your cart!");

    console.log("Your Cart:", cart);
    console.log("Total Items:", cart.length);
}

let html5QrCode;

document.getElementById("startScanner").addEventListener("click", async function () {

    const result = document.getElementById("scan-result");

    try {
        if (!html5QrCode) {
            html5QrCode = new Html5Qrcode("reader");
        }

        const cameras = await Html5Qrcode.getCameras();

        if (cameras.length === 0) {
            result.innerText = "No camera found!";
            return;
        }

        await html5QrCode.start(
            cameras[0].id,
            {
                fps: 10,
                qrbox: { width: 250, height: 250 }
            },
            (decodedText) => {
                result.innerText = "QR Code detected: " + decodedText;

                html5QrCode.stop();
            },
            () => {}
        );

    } catch (error) {
        result.innerText = "Camera permission required or camera unavailable.";
    }
});

document.getElementById("stopScanner").addEventListener("click", async function () {

    if (html5QrCode && html5QrCode.isScanning) {
        await html5QrCode.stop();
        document.getElementById("scan-result").innerText =
            "Scanner stopped.";
    }

});

