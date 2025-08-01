// 1. Ganti nama pengguna di Welcome section
document.addEventListener("DOMContentLoaded", () => {
  const username = prompt("Masukkan nama Anda:");
  if (username) {
    document.getElementById("username").textContent = username;
  }

  // 2. Validasi dan tampilkan hasil form
  const form = document.getElementById("messageForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("nameInput").value;
    const birth = document.getElementById("birthInput").value;
    const gender = document.querySelector('input[name="gender"]:checked')?.value;
    const message = document.getElementById("messageInput").value;

    if (!name || !birth || !gender || !message) {
      alert("Harap lengkapi semua data!");
      return;
    }

    const output = `
      <p><strong>Current time:</strong> ${new Date().toString()}</p>
      <p><strong>Nama:</strong> ${name}</p>
      <p><strong>Tanggal Lahir:</strong> ${birth}</p>
      <p><strong>Jenis Kelamin:</strong> ${gender}</p>
      <p><strong>Pesan:</strong> ${message}</p>
    `;
    document.getElementById("formOutput").innerHTML = output;
    form.reset();
  });
});
