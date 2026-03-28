function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

document.querySelectorAll(".faq-item").forEach(item => {
  item.addEventListener("click", () => {
    let p = item.querySelector("p");
    p.style.display = p.style.display === "block" ? "none" : "block";
  });
});

function submitForm(e) {
  e.preventDefault();
  alert("You're registered for HackNova 🚀");
}
function submitForm(e) {
    e.preventDefault();
    window.location.href = "success.html";
}