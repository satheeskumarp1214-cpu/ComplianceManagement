document.addEventListener("DOMContentLoaded", () => {
  // Highlight active nav link dynamically
  const navLinks = document.querySelectorAll(".main-nav a");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // Complaint form validation
  const form = document.querySelector(".complaint-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const title = document.getElementById("title").value.trim();
      const category = document.getElementById("category").value;
      const details = document.getElementById("details").value.trim();

      if (!title || !category || !details) {
        alert("Please fill in all required fields.");
        return;
      }

      alert("Complaint submitted successfully!");
      form.reset();
    });
  }
});
