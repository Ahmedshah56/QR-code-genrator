function generateQR() {
  const input = document.getElementById("qrInput").value.trim();
  const qrBox = document.getElementById("qrBox");
  const qrImage = document.getElementById("qrImage");
  const error = document.getElementById("error");
  const downloadBtn = document.getElementById("downloadBtn");

  qrBox.classList.add("hidden");
  error.classList.add("hidden");

  if (!input) {
    error.textContent = "Please enter text or URL";
    error.classList.remove("hidden");
    return;
  }

  const qrUrl =
    "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" +
    encodeURIComponent(input);

  qrImage.src = qrUrl;
  downloadBtn.href = qrUrl;

  qrBox.classList.remove("hidden");
}
