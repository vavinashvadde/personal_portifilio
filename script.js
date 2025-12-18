const sections = document.querySelectorAll(".section");

// IntersectionObserver reveal
const observerOptions = { root: null, rootMargin: "0px", threshold: 0.12 };
const onIntersect = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      if (entry.target.id === "skills") {
        const chips = entry.target.querySelectorAll(".grid span");
        chips.forEach((chip, idx) => setTimeout(() => chip.classList.add("pop"), idx * 90));
      }
      observer.unobserve(entry.target);
    }
  });
};
const observer = new IntersectionObserver(onIntersect, observerOptions);
sections.forEach(s => observer.observe(s));

// Simple project preview modal
const preview = document.getElementById("preview");
const previewTitle = document.getElementById("previewTitle");
const previewDesc = document.getElementById("previewDesc");
const previewClose = document.getElementById("previewClose");

document.querySelectorAll(".project-thumb").forEach(btn => {
  btn.addEventListener("click", () => {
    const title = btn.dataset.title || "Project";
    const desc = btn.dataset.desc || "";
    previewTitle.textContent = title;
    previewDesc.textContent = desc;
    preview.classList.remove("hidden");
    preview.setAttribute("aria-hidden", "false");
  });
});

previewClose && previewClose.addEventListener("click", () => {
  preview.classList.add("hidden");
  preview.setAttribute("aria-hidden", "true");
});

// close preview on background click
preview && preview.addEventListener("click", (e) => {
  if (e.target === preview) {
    preview.classList.add("hidden");
    preview.setAttribute("aria-hidden", "true");
  }
});