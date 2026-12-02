// Charge le fichier header.html depuis le même dossier que la page.
fetch('header.html')
    .then(response => {
        if (!response.ok) {
            throw new Error(`Impossible de charger header.html (${response.status})`);
        }
        return response.text();
    })
    .then(data => {
        const placeholder = document.getElementById('header-placeholder');
        if (placeholder) {
            placeholder.innerHTML = data;
        }
    })
    .catch(error => {
        console.error(error);
    });