document.addEventListener("DOMContentLoaded", () => {
  // Atualiza o link ativo da navbar conforme a rolagem nas seções da landing page
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const sections = Array.from(navLinks)
    .map((link) => {
      const targetId = link.getAttribute("href");
      if (!targetId || !targetId.startsWith("#")) return null;
      const el = document.querySelector(targetId);
      return el ? { link, el } : null;
    })
    .filter(Boolean);

  function updateActiveNavLink() {
    const scrollPos = window.scrollY + 120;
    let current = sections[0];

    for (const item of sections) {
      if (item.el.offsetTop <= scrollPos) {
        current = item;
      }
    }

    navLinks.forEach((l) => l.classList.remove("active"));
    if (current) {
      current.link.classList.add("active");
    }
  }

  window.addEventListener("scroll", updateActiveNavLink, { passive: true });
  updateActiveNavLink();
});