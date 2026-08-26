document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".filter");
  const items = document.querySelectorAll(".portfolio-item");
  if (!buttons.length) return;
  buttons.forEach(button => {
    button.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      items.forEach(item => {
        const categories = item.dataset.category.split(" ");
        item.style.display = (filter === "all" || categories.includes(filter)) ? "" : "none";
      });
    });
  });
});