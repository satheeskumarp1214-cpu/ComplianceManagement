document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".main-nav a");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  const statNumbers = document.querySelectorAll(".stat-box p, .status-card p");
  statNumbers.forEach(num => {
    const target = +num.textContent;
    let count = 0;
    const step = Math.ceil(target / 50); 
    const interval = setInterval(() => {
      count += step;
      if (count >= target) {
        num.textContent = target;
        clearInterval(interval);
      } else {
        num.textContent = count;
      }
    }, 30);
  });
  const recentItems = document.querySelectorAll(".recent li");
  recentItems.forEach(item => {
    item.addEventListener("click", () => {
      alert(`You clicked: ${item.textContent}`);
    });
  });
});
