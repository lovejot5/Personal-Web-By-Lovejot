// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

/* ===============================
   Fade-in on scroll (all pages)
================================ */
gsap.utils.toArray(".fade").forEach((el) => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
    },
  });
});

/* ===============================
   Floating background shapes
   (very subtle, premium motion)
================================ */
gsap.to(".s1", {
  y: 40,
  duration: 14,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
});

gsap.to(".s2", {
  y: -30,
  duration: 18,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
});

gsap.to(".s3", {
  y: 25,
  duration: 20,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
});

/* ===============================
   FAQ Accordion
================================ */
document.querySelectorAll(".faq-q").forEach((q) => {
  q.addEventListener("click", () => {
    const a = q.nextElementSibling;

    // Close other open answers
    document.querySelectorAll(".faq-a").forEach((el) => {
      if (el !== a) el.style.display = "none";
    });

    // Toggle current
    a.style.display = a.style.display === "block" ? "none" : "block";
  });
});
