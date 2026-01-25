/* =========================================
   Daisy Animations & Interactions
   GSAP-based, mobile + desktop safe
========================================= */

gsap.registerPlugin(ScrollTrigger);

/* =========================================
   Fade-in animations (all pages)
========================================= */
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

/* =========================================
   Floating background shapes (subtle)
========================================= */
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

/* =========================================
   FAQ Accordion
========================================= */
document.querySelectorAll(".faq-q").forEach((q) => {
  q.addEventListener("click", () => {
    const a = q.nextElementSibling;

    // Close other answers
    document.querySelectorAll(".faq-a").forEach((el) => {
      if (el !== a) el.style.display = "none";
    });

    // Toggle current
    a.style.display = a.style.display === "block" ? "none" : "block";
  });
});

/* =========================================
   Daisy Config Binding (links only)
========================================= */
document.addEventListener("DOMContentLoaded", () => {
  if (!window.DAISY_CONFIG) return;

  const linkMap = {
    navHome: DAISY_CONFIG.links.home,
    navCommands: DAISY_CONFIG.links.commands,
    navDocs: DAISY_CONFIG.links.docs,

    mNavHome: DAISY_CONFIG.links.home,
    mNavCommands: DAISY_CONFIG.links.commands,
    mNavDocs: DAISY_CONFIG.links.docs,
  };

  Object.keys(linkMap).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = linkMap[id];
  });

  // Invite buttons (desktop + mobile)
  const invite = DAISY_CONFIG.links.invite;

  const inviteBtn = document.getElementById("inviteBtn");
  const mInviteBtn = document.getElementById("mInviteBtn");

  if (inviteBtn) inviteBtn.href = invite;
  if (mInviteBtn) mInviteBtn.href = invite;
});

/* =========================================
   Mobile Menu Toggle
========================================= */
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.style.display === "flex";

    mobileMenu.style.display = isOpen ? "none" : "flex";

    if (!isOpen) {
      gsap.fromTo(
        mobileMenu,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
      );
    }
  });

  // Close menu on navigation click (mobile UX)
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.style.display = "none";
    });
  });
}
