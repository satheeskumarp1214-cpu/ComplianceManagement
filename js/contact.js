document.addEventListener("DOMContentLoaded", () => {
  
  const navLinks = document.querySelectorAll(".main-nav a");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  const cards = document.querySelectorAll(".contact-card");
  cards.forEach(card => {
    card.addEventListener("click", () => {
      const info = card.querySelector("p").textContent;
      alert(`You selected: ${info}`);
    });
  });
});
