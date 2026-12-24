const SUPABASE_URL = "https://zmjprgmfrejuancxeylh.supabase.co";
const SUPABASE_KEY = "sb_publishable_9fx8RHFwjAD-D3hNSuw-6Q_UQKcLi-x";
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// 1. Navigation entre PAPA, MAMAN, TITI, CECE
const boutons = document.querySelectorAll(".butonn"); // Récupère les 4 boutons
const sections = document.querySelectorAll("section"); // Récupère les 4 pages

boutons.forEach((bouton, index) => {
  bouton.addEventListener("click", () => {
    boutons.forEach((b) => b.classList.remove("actif"));
    bouton.classList.add("actif");
    sections[index].scrollIntoView({ behavior: "smooth" });
  });
});

// 2. Gestion des notes avec sauvegarde dans le navigateur (localStorage)
const toutesLesCases = document.querySelectorAll(".case:not(.case-titre)"); // Récupère toutes les cases sauf les 4 cases titres

// Fonction qui transforme une case en bloc de note (vide ou avec un texte déjà enregistré)
function ouvrirNote(laCase, idCase, texteInitial = "") {
  const btnPlusSauvegarde = laCase.querySelector(".btn-plus"); // Garde en mémoire le bouton "+" d'origine

  laCase.classList.add("remplie"); // Passe en bloc blanc plein
  laCase.innerHTML = `
    <textarea class="zone-texte" placeholder="Écris ta note ici...">${texteInitial}</textarea>
    <div class="actions-note">
      <button class="btn-save" type="button">${texteInitial ? "Enregistré ✓" : "Enregistrer"}</button>
      <button class="btn-suppr" type="button">Supprimer</button>
    </div>
  `;

  const textarea = laCase.querySelector(".zone-texte");
  const btnSave = laCase.querySelector(".btn-save");
  const btnSuppr = laCase.querySelector(".btn-suppr");

  if (texteInitial !== "") {
    textarea.setAttribute("readonly", true); // Verrouille si c'est une note déjà enregistrée
    btnSave.disabled = true;
  } else {
    textarea.focus(); // Place le curseur si c'est une nouvelle note
  }

  // Enregistrer le texte dans localStorage
  btnSave.addEventListener("click", () => {
    const texte = textarea.value.trim();
    if (texte === "") return;

    localStorage.setItem(idCase, texte); // Sauvegarde le texte sous l'identifiant unique de la case
    textarea.setAttribute("readonly", true);
    btnSave.textContent = "Enregistré ✓";
    btnSave.disabled = true;
  });

  // Permettre de modifier la note en recliquant dessus
  textarea.addEventListener("input", () => {
    textarea.removeAttribute("readonly");
    btnSave.textContent = "Enregistrer";
    btnSave.disabled = false;
  });

  // Supprimer la note de la mémoire et remettre le bouton "+"
  btnSuppr.addEventListener("click", () => {
    localStorage.removeItem(idCase); // Efface la note de la mémoire du navigateur
    laCase.classList.remove("remplie");
    laCase.innerHTML = `<button class="btn-plus" type="button">+</button>`; // Recrée le bouton "+"
    attacherClicPlus(laCase, idCase); // Réactive le clic sur le nouveau "+"
  });
}

// Fonction qui active le clic sur le bouton "+" d'une case
function attacherClicPlus(laCase, idCase) {
  const btnPlus = laCase.querySelector(".btn-plus");
  if (!btnPlus) return;
  btnPlus.addEventListener("click", () => {
    ouvrirNote(laCase, idCase, ""); // Ouvre une note vide
  });
}

// Au chargement de la page : parcourt les 20 cases et restaure celles qui ont une note enregistrée
toutesLesCases.forEach((laCase, index) => {
  const idCase = `note-case-${index}`; // Crée un identifiant unique : note-case-0, note-case-1...
  const texteSauvegarde = localStorage.getItem(idCase); // Vérifie s'il y a déjà un texte enregistré

  if (texteSauvegarde) {
    ouvrirNote(laCase, idCase, texteSauvegarde); // Affiche directement la note enregistrée
  } else {
    attacherClicPlus(laCase, idCase); // Sinon laisse le bouton "+" cliquable
  }
});
