document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".main-nav a");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
  const loginForm = document.querySelector(".login-box form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault(); 
      const username = loginForm.querySelector("input[type='text']").value.trim();
      const password = loginForm.querySelector("input[type='password']").value.trim();

      if (username === "" || password === "") {
        alert("Please fill in both fields.");
        return;
      }
      if (username === "admin" && password === "1234") {
        alert("Login successful!");
        window.location.href = "dashboard.html"; 
      } else {
        alert("Invalid credentials. Try again.");
      }
    });
  }
});
