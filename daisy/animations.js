gsap.registerPlugin(ScrollTrigger);

// Hero entrance animation
gsap.to(".fade", {
  opacity: 1,
  y: 0,
  duration: 1.2,
  stagger: 0.25,
  ease: "power3.out",
  delay: 0.3
});

// Soft glow pulse on primary button (Discord-like)
gsap.to(".btn.primary", {
  boxShadow: "0 0 26px rgba(0,198,255,0.65), 0 0 52px rgba(0,114,255,0.35)",
  duration: 2.5,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});

// Floating background glow dots (soft motion effect)
gsap.to(".hero", {
  backgroundPosition: "200% 200%",
  duration: 30,
  repeat: -1,
  yoyo: true,
  ease: "linear"
});
