// Generate QR Code
async function generateQR() {
  const text = document.getElementById("qrInput").value;
  if (!text) {
    alert("Please enter text");
    return;
  }

  const response = await fetch("http://localhost:5000/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });

  const data = await response.json();
  if (data.qrCode) {
    document.getElementById("qrResult").innerHTML =
      `<img src="${data.qrCode}" alt="QR Code">`;
  }
}

// QR Scanner
let scanner;
function startScanner() {
  scanner = new Instascan.Scanner({ video: document.getElementById("preview") });
  scanner.addListener("scan", function (content) {
    document.querySelector("#scanResult span").textContent = content;
  });
  Instascan.Camera.getCameras().then(function (cameras) {
    if (cameras.length > 0) {
      scanner.start(cameras[0]);
    } else {
      alert("No cameras found.");
    }
  }).catch(function (e) {
    console.error(e);
  });
}

function stopScanner() {
  if (scanner) scanner.stop();
}