document.addEventListener("DOMContentLoaded", () => {
  // Highlight active nav link dynamically
  const navLinks = document.querySelectorAll(".main-nav a");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // Add color coding to statuses
  const rows = document.querySelectorAll(".track-table tr");
  rows.forEach(row => {
    const statusCell = row.cells[1];
    if (!statusCell) return;

    const status = statusCell.textContent.trim().toLowerCase();
    if (status === "resolved") {
      statusCell.style.color = "green";
    } else if (status === "pending") {
      statusCell.style.color = "orange";
    } else if (status === "in progress") {
      statusCell.style.color = "blue";
    }
  });

  rows.forEach((row, index) => {
    if (index === 0) return; // skip header
    row.addEventListener("click", () => {
      const id = row.cells[0].textContent;
      const status = row.cells[1].textContent;
      alert(`Complaint ID: ${id}\nStatus: ${status}`);
    });
  });
});
