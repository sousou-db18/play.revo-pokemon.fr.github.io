// 1. On récupère le bouton Quitter grâce à son ID
const boutonQuitter = document.getElementById('btn-quitter');

// 2. On écoute le clic sur ce bouton
boutonQuitter.addEventListener('click', () => {
    
    // 3. On redirige l'utilisateur vers la page "À bientôt"
    window.location.href = 'quitter.html';
    
});