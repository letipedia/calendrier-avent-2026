// Récupérer la date actuelle
//const aujourdHui = new Date();
const aujourdHui = new Date(2026, 11, 10);

// Récupérer le jour et le mois
const jour = aujourdHui.getDate();
const mois = aujourdHui.getMonth();

// Vérifier si nous sommes en décembre 2026
const periodeAvent = mois === 11 && aujourdHui.getFullYear() === 2026;

// Déterminer le dernier jour accessible
let dernierJour = 0;

console.log("DATE SIMULÉE :", aujourdHui);
console.log("DERNIER JOUR ACCESSIBLE :", dernierJour);
console.log("DERNIER JOUR ACCESSIBLE :", dernierJour);


if (periodeAvent) {
    dernierJour = jour;
} else if (aujourdHui > new Date(2026, 11, 24)) {
    dernierJour = 24;
}

// Récupérer toutes les cases du calendrier
const cases = document.querySelectorAll(".case");

// Parcourir chaque case
cases.forEach((uneCase) => {

    // Récupérer le numéro de la case
    const numero = Number(uneCase.textContent);

    // Vérifier si la case est accessible
    if (numero <= dernierJour) {

        // La case est ouverte
        uneCase.classList.add("ouverte");

    } else {

        // La case est verrouillée
        uneCase.classList.add("verrouillee");

        // Empêcher l'ouverture de la journée
        uneCase.removeAttribute("href");

        // Afficher un message au clic
        uneCase.addEventListener("click", (evenement) => {
            evenement.preventDefault();
            alert("🔒 Patience, agente ! Cette case n'est pas encore accessible. Reviens le jour indiqué pour poursuivre ta mission !");
        });
    }
});
