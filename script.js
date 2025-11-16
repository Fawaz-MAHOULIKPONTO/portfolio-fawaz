/**
 * Fichier script.js
 * Gère l'interactivité (validation) et l'amélioration de l'expérience utilisateur (défilement fluide).
 * ---------------------------------------------------------------
 */

// ================================================================
// 1. GESTION DE LA VALIDATION DU FORMULAIRE DE CONTACT
// ================================================================

const formContact = document.getElementById('contact-form');
const msgValidation = document.getElementById('validation-message');

// Ciblage des champs du formulaire par leurs IDs
const inputPrenom = document.querySelector('#prenom-input');
const inputNom = document.querySelector('#nom-input');
const inputSujet = document.getElementById('sujet-input');
const inputMessage = document.getElementById('message-input');


/**
 * Fonction de validation du formulaire de contact.
 * Vérifie si les champs respectent les critères minimums.
 */
function validerFormulaire(e) {
    // 1. Empêcher l'envoi par défaut (rechargement de page)
    e.preventDefault(); 

    // 2. Nettoyage et initialisation des erreurs
    msgValidation.textContent = '';
    let erreurs = [];

    // Utilisation de .trim() pour ignorer les espaces blancs
    const prenom = inputPrenom.value.trim();
    const nom = inputNom.value.trim();
    const sujet = inputSujet.value.trim();
    const message = inputMessage.value.trim();

    // 3. Logique de validation
    if (prenom.length < 2) {
        erreurs.push("Le prénom doit contenir au moins 2 caractères.");
    }
    
    if (nom === '') {
        erreurs.push("Le nom est un champ requis.");
    }

    if (sujet.length < 5) {
        erreurs.push("Veuillez donner un sujet plus précis (minimum 5 caractères).");
    }

    if (message.length < 10) {
        erreurs.push("Le message est trop court, minimum 10 caractères requis.");
    }


    // 4. Affichage des résultats
    if (erreurs.length > 0) {
        msgValidation.style.color = 'red';
        msgValidation.textContent = "Erreur(s) : " + erreurs.join(" | ");
        // Retour visuel/haptique si possible
        if (navigator.vibrate) navigator.vibrate(100); 
    } else {
        // Succès : Simuler l'envoi et réinitialiser
        msgValidation.style.color = '#00ffc2'; 
        msgValidation.textContent = "Message envoyé avec succès ! (Simulation)";
        
        formContact.reset();
    }
}

// Attacher l'écouteur d'événement à la soumission du formulaire
formContact.addEventListener('submit', validerFormulaire);


// ==============================================================
// 2. GESTION DU DÉFILEMENT FLUIDE (SMOOTH SCROLLING)
// ==============================================================

// Sélectionner tous les liens de navigation (et le bouton "Voir mes projets")
const navLinks = document.querySelectorAll('.nav-links a, .btn-principal'); 

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        // Vérifier si le lien est une ancre (commence par #)
        if (this.hash !== "") {
            // Empêcher le défilement instantané par défaut
            e.preventDefault();
            
            const targetId = this.hash; // Récupère l'ID de la cible (ex: #projets)
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Utilisation de l'API scrollIntoView avec l'option "smooth"
                targetElement.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }
    });
});

// =================================================================
// 3. EFFET INTERACTIF SUR LE BOUTON D'ACCUEIL (Effet de survol)
// =================================================================

const btnProjet = document.querySelector('.btn-principal'); 

btnProjet.addEventListener('mouseover', function() {
    btnProjet.textContent = "Allez-y !";
});

btnProjet.addEventListener('mouseout', function() {
    btnProjet.textContent = "Voir mes projets";
});