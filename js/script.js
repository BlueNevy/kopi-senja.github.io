const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwmkr-D1dIag_oAnzFLKSKzjXINM2WIaRGgnR-aXDuqT44Kjps7mRRsSmVT65BNvwqQHg/exec";

document.getElementById("formAcara").addEventListener("submit", function (e) {
  e.preventDefault();
  const data = {
    formType: "Acara",
    nama: document.getElementById("acaraNama").value,
    detail1: document.getElementById("acaraJenis").value,
    detail2: document.getElementById("acaraTanggal").value,
    detail3: document.getElementById("acaraTamu").value,
    whatsapp: document.getElementById("acaraWA").value,
  };
  fetch(SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
    .then(() => {
      alert("Pemesanan acara berhasil dikirim! Kami akan menghubungi Anda via WhatsApp.");
      this.reset();
    })
    .catch(() => alert("Terjadi kesalahan. Silakan coba lagi."));
});

document.getElementById("formOnline").addEventListener("submit", function (e) {
  e.preventDefault();
  const data = {
    formType: "Online",
    nama: document.getElementById("onlineNama").value,
    detail1: document.getElementById("onlineMenu").value,
    detail2: document.getElementById("onlineJumlah").value,
    detail3: document.getElementById("onlineMetode").value,
    whatsapp: document.getElementById("onlineWA").value,
  };
  fetch(SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
    .then(() => {
      alert("Pesanan online berhasil dikirim! Kami akan menghubungi Anda via WhatsApp.");
      this.reset();
    })
    .catch(() => alert("Terjadi kesalahan. Silakan coba lagi."));
});
