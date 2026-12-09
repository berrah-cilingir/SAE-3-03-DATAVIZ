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
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  tabs();
});
