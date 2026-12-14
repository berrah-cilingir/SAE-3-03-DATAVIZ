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
              current_path.style.fill = "var(--orange)";
              current_path.style.stroke = "var(--dark-green)";
            } else {
              current_path.style.fill = "var(--black)";
            }

            // Application des filtres
            if (checkboxe1.checked) {
              current_path.style.opacity = 1;
            } else if (checkboxe2.checked) {
              if (evolution >= 0) {
                current_path.style.opacity = 0.075;
              } else {
                current_path.style.opacity = 1;
              }
            } else {
              if (evolution < 0) {
                current_path.style.opacity = 0.075;
              } else {
                current_path.style.opacity = 1;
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

      // Timeline
      const timeline = document.querySelectorAll(".timeline li");
      timeline.forEach((year) => {
        console.log(year);
        year.addEventListener("click", () => {
          console.log("CLICK TIME");
          anneeDebut = year.dataset["year"];
          // Changement dynamique du titre de la carte
          document.getElementById("map-annee-debut").innerText = anneeDebut;

          // Supression de la classe pour tous les éléments
          timeline.forEach((li) => {
            li.classList.remove("year-active");
          });

          // Ajout d'une classe pour l'élément cliqué'
          year.classList.add("year-active");
          colorer();
        });
      });
    });
});






// généré par IA ,Code permettant de naviguer via le nav bar vers la chine ou le brésil tout en étant dasn l'autre section
document.addEventListener("click", (event) => {
  const tab = event.target.closest('.tab-menu [role="tab"]');
  const navLink = event.target.closest('nav a[href="#bresil"], nav a[href="#chine"]');

  const targetId = tab
    ? tab.dataset.target
    : navLink
      ? navLink.getAttribute("href").slice(1)
      : null;

  if (!targetId) return;

  event.preventDefault();

  document.querySelectorAll('.tab-menu [role="tab"]').forEach((el) => {
    el.classList.toggle("tab-active", el.dataset.target === targetId);
  });

  document.querySelectorAll(".tab-content").forEach((panel) => {
    const active = panel.id === targetId;
    panel.style.display = active ? "" : "none";
  });

  if (navLink) {
    const panel = document.getElementById(targetId);
    if (panel) panel.scrollIntoView({ behavior: "smooth" });
  }
});

// Masquer la Chine au chargement par défaut
document.addEventListener("DOMContentLoaded", () => {
  const chine = document.getElementById("chine");
  if (chine) chine.style.display = "none";
});