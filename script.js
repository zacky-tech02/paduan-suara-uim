// Ganti URL di bawah ini dengan URL Web App dari Google Apps Script
const scriptURL = "https://script.google.com/macros/s/AKfycbwczYTjrbOF8Y3x4T1ni7Hw4H0DW05fCQ5pIzK-wdYPEhqePVGcjeB-z7L6OWCtt2gO/exec";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formPendaftaran");

  form.addEventListener("submit", e => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    fetch(scriptURL, {
      method: "POST",
      body: JSON.stringify(data)
    })
    .then(res => {
      alert("✅ Pendaftaran berhasil!");
      form.reset();
    })
    .catch(err => alert("❌ Terjadi kesalahan: " + err));
  });
});
