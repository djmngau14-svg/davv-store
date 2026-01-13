// Tombol BELI → WhatsApp
const buyButtons = document.querySelectorAll(".btn-buy");

buyButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const game = btn.parentElement.querySelector("h3").innerText;
    const harga = btn.parentElement.querySelector(".harga").innerText;

    const pesan = `Halo Davv Store, saya mau top up ${game} (${harga})`;
    const nomorWA = "6281234567890";

    const url = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;
    window.open(url, "_blank");
  });
});

// Login dummy (palsu dulu)
const loginBtn = document.querySelector(".login button");

loginBtn.addEventListener("click", () => {
  const user = document.querySelector(".login input[type='text']").value;
  const pass = document.querySelector(".login input[type='password']
