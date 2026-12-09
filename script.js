// Numéro WhatsApp de la boutique (sans le +)
const numeroWhatsApp = "221710080069";

const cartes = document.querySelectorAll(".carte-style");
const boutonsFiltre = document.querySelectorAll(".puce-filtre");
const listePanier = document.getElementById("liste-panier");
const totalPanier = document.getElementById("total-panier");
const compteurPanier = document.getElementById("compteur-panier");
const boutonCommander = document.getElementById("bouton-commander");

let panier = [];

// Affiche un prix comme "11 000 FCFA"
function formaterPrix(prix) {
  return prix.toLocaleString("fr-FR") + " FCFA";
}

// ----- Filtres du catalogue -----
boutonsFiltre.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    boutonsFiltre.forEach(function (b) {
      b.classList.remove("puce-filtre--actif");
    });
    bouton.classList.add("puce-filtre--actif");

    const filtre = bouton.dataset.filtre;
    cartes.forEach(function (carte) {
      const visible = filtre === "tous" || carte.dataset.categorie.includes(filtre);
      carte.classList.toggle("cachee", !visible);
    });
  });
});

// ----- Panier -----
cartes.forEach(function (carte) {
  const boutonAjout = carte.querySelector(".carte-plante__bouton-ajout");
  boutonAjout.addEventListener("click", function () {
    const nom = carte.dataset.nom;
    const prix = Number(carte.dataset.prix);
    const dejaLa = panier.find(function (article) {
      return article.nom === nom;
    });

    if (dejaLa) {
      dejaLa.quantite++;
    } else {
      panier.push({ nom: nom, prix: prix, quantite: 1 });
    }

    boutonAjout.textContent = "Ajouté ✓";
    setTimeout(function () {
      boutonAjout.textContent = "Ajouter";
    }, 1200);

    afficherPanier();
  });
});

function retirer(nom) {
  panier = panier.filter(function (article) {
    return article.nom !== nom;
  });
  afficherPanier();
}

function afficherPanier() {
  listePanier.innerHTML = "";
  let total = 0;
  let nombre = 0;

  if (panier.length === 0) {
    listePanier.innerHTML = '<li class="panier-lateral__vide">Aucune plante ajoutée pour l\'instant.</li>';
  }

  panier.forEach(function (article) {
    total += article.prix * article.quantite;
    nombre += article.quantite;

    const ligne = document.createElement("li");
    ligne.className = "ligne-panier";
    ligne.innerHTML =
      '<div><div class="ligne-panier__nom"></div><div class="ligne-panier__details"></div></div>' +
      '<button class="ligne-panier__retirer">Retirer</button>';
    ligne.querySelector(".ligne-panier__nom").textContent = article.nom;
    ligne.querySelector(".ligne-panier__details").textContent =
      article.quantite + " × " + formaterPrix(article.prix);
    ligne.querySelector(".ligne-panier__retirer").addEventListener("click", function () {
      retirer(article.nom);
    });
    listePanier.appendChild(ligne);
  });

  totalPanier.textContent = formaterPrix(total);
  compteurPanier.textContent = nombre;
  boutonCommander.disabled = panier.length === 0;
}

// ----- Commande WhatsApp -----
boutonCommander.addEventListener("click", function () {
  let message = "Bonjour La Planta, je voudrais commander :\n";
  let total = 0;

  panier.forEach(function (article) {
    message += "- " + article.quantite + " × " + article.nom + " (" + formaterPrix(article.prix) + ")\n";
    total += article.prix * article.quantite;
  });

  message += "Total : " + formaterPrix(total);

  const lien = "https://wa.me/" + numeroWhatsApp + "?text=" + encodeURIComponent(message);
  window.open(lien, "_blank");
});
