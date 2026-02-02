const input = document.getElementById("inputHuruf");
const tampilTeks = document.getElementById("tampilTeks");
const btnReset = document.getElementById("btnReset");
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.onload = () => input.focus();
document.body.addEventListener("click", () => input.focus());

input.addEventListener("input", () => {
  const huruf = input.value.toLowerCase();
  if (huruf.match(/[a-z]/)) {
    const hurufKapital = huruf.toUpperCase();
    const span = document.createElement("span");
    span.textContent = hurufKapital;
    span.classList.add("huruf");
    span.style.backgroundColor = warnaAcakKompleks();
    tampilTeks.appendChild(span);

    // Auto scroll ke bawah saat baris penuh
    setTimeout(() => {
      tampilTeks.lastElementChild.scrollIntoView({ behavior: "smooth", block: "end" });
      btnReset.scrollIntoView({ behavior: "smooth", block: "end" });
    }, 100);

    // Suara huruf
    speechSynthesis.cancel();
    const suara = new SpeechSynthesisUtterance(huruf);
    suara.lang = "id-ID";
    speechSynthesis.speak(suara);
  }
  input.value = '';
  const batasTinggi = window.innerHeight * 0.8; // misalnya 80% dari tinggi layar
  if (tampilTeks.scrollHeight > batasTinggi) {
    tampilkanNotifikasi("Layar sudah penuh, tekan Reset untuk memulai kembali.");
  }
});

btnReset.addEventListener("click", () => {
  tampilTeks.innerHTML = '';
  input.disabled = false;
  input.style.cursor = "auto";
  input.focus();
  const notif = document.getElementById("notifPesan");
  if (notif) {
    notif.style.display = "none";
  }
});

// Scroll ke atas
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Tampilkan tombol jika scroll cukup jauh
window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
});

// Warna acak kompleks
function warnaAcakKompleks() {
  const hue = Math.floor(Math.random() * 360);
  const saturation = 60 + Math.random() * 30;
  const lightness = 45 + Math.random() * 15;
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

function tampilkanNotifikasi(pesan) {
  let notif = document.getElementById("notifPesan");
  if (!notif) {
    notif = document.createElement("div");
    notif.id = "notifPesan";
    notif.style.position = "fixed";
    notif.style.top = "20px";
    notif.style.left = "50%";
    notif.style.transform = "translateX(-50%)";
    notif.style.background = "#800000";
    notif.style.color = "#fff";
    notif.style.padding = "12px 20px";
    notif.style.borderRadius = "8px";
    notif.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
    notif.style.fontSize = "16px";
    notif.style.zIndex = "999";
    document.body.appendChild(notif);
  }
  notif.textContent = pesan;
  notif.style.display = "block";
  // Nonaktifkan input
  input.disabled = true;
  input.style.cursor = "not-allowed";
}

 /*---Pop up dukung kami---*/
// Tampilkan popup setelah 5 detik
setTimeout(() => {
  document.getElementById("popupDonasi").style.display = "block";
}, 5000);

// Fungsi tutup popup
function tutupPopupDonasi() {
  document.getElementById("popupDonasi").style.display = "none";
}