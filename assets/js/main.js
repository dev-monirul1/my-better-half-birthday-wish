document.addEventListener("DOMContentLoaded", () => {
  const bar = document.querySelector(".progress-bar-love");
  const update = () => {
    if (!bar) return;
    let h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
  };
  addEventListener("scroll", update);
  update();
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("show");
          observer.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(() => {
      let h = document.createElement("span");
      h.className = "heart";
      h.textContent = ["♥", "♡", "✦"][Math.floor(Math.random() * 3)];
      h.style.left = Math.random() * 100 + "vw";
      h.style.fontSize = 12 + Math.random() * 22 + "px";
      h.style.animationDuration = 7 + Math.random() * 7 + "s";
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 15000);
    }, 850);
  }
  document.querySelectorAll("[data-reveal]").forEach((btn) =>
    btn.addEventListener("click", () => {
      let el = document.getElementById(btn.dataset.reveal);
      if (el) el.classList.toggle("open");
    }),
  );
});
