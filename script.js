const currentYear = document.getElementById("current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const motionTargets = document.querySelectorAll(
  ".hero-section, .hero-panel, .about-section, .about-card, " +
  ".projects-section, .project-card, .services-section, .service-card, " +
  ".contact-section, .contact-card"
);
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  document.documentElement.classList.add("motion-ready");

  const observer = new IntersectionObserver(
    (entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          activeObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -24px 0px"
    }
  );

  motionTargets.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.setProperty(
      "--reveal-delay",
      `${Math.min((index % 5) * 55, 220)}ms`
    );
    observer.observe(element);
  });
} else {
  motionTargets.forEach((element) => element.classList.add("is-visible"));
}

const isLocalPreview = ["localhost", "127.0.0.1", "::1"].includes(
  window.location.hostname
);

if ("serviceWorker" in navigator && !isLocalPreview) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch((error) => {
      console.error("Falha ao registrar o service worker.", error);
    });
  });
}
