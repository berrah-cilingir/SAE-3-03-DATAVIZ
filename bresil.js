

// Récupération du fichier JSON
fetch('BRESIL-DONNEE.json')
    .then(response => response.json())
    .then(json => {

        // Extraction des données
        const labels = json.deforestation.map(item => item.Year);
        const valeurs = json.deforestation.map(item => item.Forestarea);

        // Création du graphique
        const ctx = document.getElementById('myChart');

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Graphique déforestation',
                    data: valeurs,
                    borderWidth: 1
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });

    })
    .catch(error => {
        console.error("Erreur lors de la récupération du JSON :", error);
    });

