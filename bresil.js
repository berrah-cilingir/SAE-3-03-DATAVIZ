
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
                    label: 'Zone forestière (km²), 1990-2025',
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
                        min: 450000000 ,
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

