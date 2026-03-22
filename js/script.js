const overlay = document.getElementById("customOverlay");
const modal = document.querySelector(".modal");
const modalTitle = document.querySelector(".title");
const modalSubtitle = document.querySelector(".subtitle");
const modalBody = document.querySelector(".modal-body");
const modalOk = document.getElementById("modalOk");
const xmark = document.querySelector(".xmark");

function showAlert(message, type = "error") {
   modalBody.textContent = message;

  if (type === "success") {
    modalTitle.textContent = "Sucesso!";
    modalSubtitle.textContent = "Login efetuado";
    modalSubtitle.style.fontWeight = "bold";
    xmark.textContent = "✔";
    xmark.style.background = "#2ecc71"; 
    modal.style.background = "#ffffff";
    modal.style.color = "#333";
  }
  
  else {
    modalTitle.textContent = "Erro";
    modalSubtitle.textContent = "Por favor verifique os campos";
    modalSubtitle.style.fontWeight = "bold";
    xmark.textContent = "✖";
    xmark.style.background = "#e74c3c";
    modal.style.background = "#2b2b2b";
    modal.style.color = "#fff";
  }

  overlay.classList.add("show");
  document.body.style.overflow = "hidden";
}


  function hideAlert() {
    overlay.classList.remove("show");
    document.body.style.overflow = "";
}

modalOk.addEventListener("click", hideAlert);
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) hideAlert();
}); 

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && overlay.classList.contains("show")) hideAlert();
});


window.alert = function (msg) {
  showAlert(msg);
};


const form = document.getElementById("login_form");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("password").value.trim();

  if (!nome || !email || !senha) {
    showAlert("", "error");
    return;
  }

  showAlert("Login realizado com sucesso!", "success");
});