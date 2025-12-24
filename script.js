function toggleContent(element) {
  const container = element.closest(".container");
  const content = container.querySelector(".content");
  const toggleBtn = element.querySelector(".toggle-btn");

  content.classList.toggle("active");
  toggleBtn.textContent = content.classList.contains("active") ? "−" : "+";
}
