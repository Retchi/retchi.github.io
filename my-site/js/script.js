document.getElementById("year").textContent = new Date().getFullYear();
var btn = document.getElementById("copy-btn");
if (btn) {
  btn.addEventListener("click", function () {
    var status = document.getElementById("copy-status");
    if (navigator.clipboard) {
      navigator.clipboard.writeText("naflamelast@gmail.com");
    }
    status.textContent = "Почта скопирована!";
  });
}
