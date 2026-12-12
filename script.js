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

async function chargerCarte() {
  const response = await fetch("images/world.svg");
  document.querySelector(".map-container").innerHTML += await response.text();
}



document.addEventListener("DOMContentLoaded", function () {
  tabs();
  chargerCarte();

  fetch("data.json")
  .then((response) => response.json())
  .then((data) => {
    const anneeDebut = "1990";
    const anneeFin = "2020";
    data.forEach((country) => {
      console.log(country.name);
      // let taux = country["Forest rate (%)"];
      let surface_debut = country.years[anneeDebut].forestArea;
      let surface_fin = country.years[anneeFin].forestArea;
      // Calcul du taux d'évolution de surface forestière arrondi à 2 décimales
      let evolution = (((surface_fin - surface_debut) / surface_debut) * 100).toFixed(2);

      // Sélection de tous les éléments 'path' correspondant au pays
      current_paths = document.querySelectorAll(
        `path[name="${country.name}"]`,
      );
      console.log(evolution);
      current_paths.forEach((current_path) => {
        if (evolution >= 10) {
          current_path.style.fill = "var(--dark-green)";
          current_path.style.stroke = "var(--light-green)";
        } else if (evolution >= 5){
          current_path.style.fill = "var(--mid-green)";
          current_path.style.stroke = "var(--dark-green)";
        } else if (evolution >= 0){
          current_path.style.fill = "var(--light-green)";
          current_path.style.stroke = "var(--dark-green)";
        } else if (evolution <= -5){
          current_path.style.fill = "var(--red)";
          current_path.style.stroke = "var(--black)";
        } else if (evolution < 0){
          current_path.style.fill = "var(--light-green)";
          current_path.style.stroke = "var(--dark-green)";
        } else if (evolution <= -10){
          current_path.style.fill = "var(--black)";
        }
      });
    });
  });
});
