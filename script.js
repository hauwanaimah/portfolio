document.getElementById("workBtn").addEventListener("click", () => {
  document.getElementById("skills").scrollIntoView({
    behavior: "smooth"
  });
});

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

hiddenElements.forEach(el => observer.observe(el));