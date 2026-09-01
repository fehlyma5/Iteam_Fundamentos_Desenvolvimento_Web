const  modal = document.getElementById("cvModal");
const openModalBtn = document.getElementById("openCvModal");
const closeModalBtn = document.querySelector(".close-btn");
const cvForm = document.getElementById("cvForm");

openModalBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeModalBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

cvForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Currículo enviado com sucesso!");
  modal.style.display = "none";
  cvForm.reset();
});

