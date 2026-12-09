function tabs() {
  const links = document.querySelectorAll(".tab-menu li");
  const content = document.querySelectorAll(".tab-content");

  const toggle = (targetId) => {
    console.log(targetId);

    content.forEach((elt) => {
      if (elt.id === targetId) {
        elt.style.display = "block";
        document
          .querySelector(`[data-target="${elt.id}"]`)
          .classList.add("tab-active");
      } else {
        elt.style.display = "none";
        document
          .querySelector(`[data-target="${elt.id}"]`)
          .classList.remove("tab-active");
      }
      document.querySelector(`[data-target="${elt.id}"]`.classList);
    });
  };

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      toggle(link.dataset.target);
    });
    if (link.classList.contains("tab-active")) {
      toggle(link.dataset.target);
      if (link.dataset.target == "chine") {
        link.style.color = "var(--light-green)";
        link.style.backgroundColor = "var(--dark-green)";
        link.style.fontWeight = "700";
      } else if (link.dataset.target == "bresil") {
        link.style.color = "var(--light-green)";
        link.style.backgroundColor = "var(--black)";
        link.style.fontWeight = "700";
      } else {
        link.style.color = "var(--dark-green)";
        link.style.backgroundColor = "var(--light-green)";
        link.style.fontWeight = "400";
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  tabs();
});
