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

// BRESIL//

// Récupération du fichier JSON
fetch('BRESIL-DONNEE.json')
    .then(response => response.json())
    .then(json => {

        // Extraction des données
        const labels = json.deforestation.map(item => item.Year);
        const valeurs = json.deforestation.map(item => item.Forestarea);

        // Configuration commune aux deux graphiques
        const config = {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Zone forestière (km2)',
                    data: valeurs,
                    backgroundColor: '#941B0C',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        min: 450000000,
                        max: 650000000
                    }
                }
            }
        };

        // Création du petit graphique
        const ctx = document.getElementById('ChartBresil');

        new Chart(ctx, config);

        // Création du graphique agrandi
        let zoomChart;

        const overlay = document.querySelector('.overlay');

        // Ouverture de la pop-up au clic
        ctx.addEventListener('click', () => {

            overlay.style.display = 'flex';

            // Création du graphique agrandi
            if (zoomChart) {
                zoomChart.destroy();
            }

            zoomChart = new Chart(
                document.querySelector('.zoomChart'),
                config
            );
        });

        // Fermeture avec le bouton
        document.querySelector('.close').addEventListener('click', () => {
            overlay.style.display = 'none';
        });

        // Fermeture en cliquant sur le fond sombre
        overlay.addEventListener('click', (event) => {
            if (event.target === overlay) {
                overlay.style.display = 'none';
            }
        });

    })
    .catch(error => {
        console.error(
            "Erreur lors de la récupération du JSON :",
            error
        );
    });

