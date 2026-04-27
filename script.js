var akunValid = {
  username: "admin",
  password: "1234",
};

function validasiLogin(event) {
  event.preventDefault();

  var username = document.getElementById("loginUser").value;
  var password = document.getElementById("loginPass").value;

  if (username === akunValid.username && password === akunValid.password) {
    alert("Login berhasil! Selamat datang, " + username + ".");
  } else {
    alert("Username atau password salah.");
  }
}
