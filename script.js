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

  // Adapter la valeur checked en fonction de si le bouton est coché ou non

  // checkboxe1.addEventListener("change", function(){
  //   console.log(checkboxe1);
  //   checkboxe1.checked = !(checkboxe1.checked)
  // })
  // checkboxe2.addEventListener("change", function(){
  //   checkboxe2.checked = !(checkboxe2.checked)
  // })
  // checkboxe3.addEventListener("change", function(){
  //   checkboxe3.checked = !(checkboxe3.checked)
  // })

  const checkboxe1 = document.getElementById("all");
  const checkboxe2 = document.getElementById("less");
  const checkboxe3 = document.getElementById("more");
  const checkboxes = document.querySelectorAll(".checkbox input");

  fetch("data.json")
    .then((response) => response.json())
    .then((data) => {
      let anneeDebut = "1990";
      const anneeFin = "2020";

      function colorer() {
        data.forEach((country) => {
          console.log(country.name);
          let surface_debut = country.years[anneeDebut].forestArea;
          let surface_fin = country.years[anneeFin].forestArea;
          // Calcul du taux d'évolution de surface forestière arrondi à 2 décimales
          let evolution = (
            ((surface_fin - surface_debut) / surface_debut) *
            100
          ).toFixed(2);

          // Sélection de tous les éléments 'path' correspondant au pays
          current_paths = document.querySelectorAll(
            `path[name="${country.name}"]`,
          );
          // Coloriage de chaque élément
          current_paths.forEach((current_path) => {
            if (evolution >= 10) {
              current_path.style.fill = "var(--dark-green)";
              current_path.style.stroke = "var(--light-green)";
            } else if (evolution >= 5) {
              current_path.style.fill = "var(--mid-green)";
              current_path.style.stroke = "var(--dark-green)";
            } else if (evolution >= 0) {
              current_path.style.fill = "var(--light-green)";
              current_path.style.stroke = "var(--dark-green)";
            } else if (evolution <= -5) {
              current_path.style.fill = "var(--red)";
              current_path.style.stroke = "var(--black)";
            } else if (evolution < 0) {
              current_path.style.fill = "var(--light-green)";
              current_path.style.stroke = "var(--dark-green)";
            } else if (evolution <= -10) {
              current_path.style.fill = "var(--black)";
            }

            // Application des filtres
            if (checkboxe1.checked) {
              current_path.style.display = "";
            } else if (checkboxe2.checked) {
              if (evolution >= 0) {
                current_path.style.display = "none";
              } else {
                current_path.style.display = "";
              }
            } else {
              if (evolution < 0) {
                current_path.style.display = "none";
              } else {
                current_path.style.display = "";
              }
            }
          });
        });
      }

      // Écoute des changements de filtres
      checkboxes.forEach((checkbox) => {
        checkbox.addEventListener("change", () => {
          console.log("change reçu", checkbox.id);
          colorer();
        });
      });
      colorer();
    });
});
