  function toggleAccordion(button) {
    const content = button.nextElementSibling;
    const icon = button.querySelector('svg');

    if (content.style.maxHeight) {
      content.style.maxHeight = null;
      icon.classList.remove('rotate-180');
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
      icon.classList.add('rotate-180');
    }
  }
  

  const btn = document.getElementById("scrollTopBtn");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      btn.classList.remove("hidden");
    } else {
      btn.classList.add("hidden");
    }
  });

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }  