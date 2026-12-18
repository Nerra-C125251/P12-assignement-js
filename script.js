const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;

  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
  affiche(products);
  trierMarque(products)
  trierQuantite(products)
  rechercherProduit(products);
});

/*----Fonction d'affichage----*/

//Rôle: affiche dans le document les smartphones
//Paramètre: les smartphones, le fichier json contenant les smartphones
//retour: Rien

function affiche(telephones) {
  //je récupère la balise section avec l'id productsContainer
  let section = document.getElementById("productsContainer")
  //remettre la section à 0
  section.innerHTML = ""
  //Je parcours mon tableau:
  //Pour chacune des téléphones.
  telephones.forEach(telephone => {
    //Je construit le template en injectant la donnée
    let template = `<article class="product-card">
          <a href="product.html?id=${telephone.id}" class="product-link">
            <div class="product-image">
            <img src="${telephone.images[2]}" alt="${telephone.title}, vue de face">

            </div>
            <div class="product-info">
              <p class="product-brand">${telephone.brand}</p>
              <h3>${telephone.title}</h3>
              <p class="product-description">${telephone.description}</p>
              <div class="product-meta flex align-center space-between">
                <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i>${telephone.rating}</span>
                <span class="product-stock">${telephone.stock} en stock</span>
              </div>
              <p class="product-price">${telephone.price} €</p>
            </div>
          </a>
          <!-- Boutton des favoris -->
          <div class="favorite-button-wrapper hidden">
            <button class="favorite-button" type="button" aria-label="Ajouter ${telephone.title} aux favoris">
              <i class="fa-regular fa-heart" aria-hidden="true"></i>
              <i class="fa-solid fa-heart hidden " aria-hidden="true"></i>
            </button>`
    //Je l'envoie dans le document là où je souhaite l'afficher
    //Je rajoute le template dans la selection
    section.innerHTML += template

    /*---- Faire interragir le bouton favoris---- */
    //En cliquant sur le coeur, celui-ci passe en jaune pour montrer qu'il passe en favoris
    //récupérer les boutons.
    let favbtns = document.querySelectorAll(".fa-heart")
    favbtns.forEach(favbtn => {
      //Je met un micro pour entendre le click
      favbtn.addEventListener("click", () => {
        favbtn.classList.toggle("colorfavbtn")
      })
    })
    console.log(favbtns)
    /*------------------------------------------- */

  })
}

/*------------------------------*/

/*----Fonction de trie----*/

//rôle : trier le document par marque
//paramètre: marques
//Retour: rien
function trierMarque(marques) {
  let bouton = document.getElementById("btn")
  bouton.addEventListener("click", () => {
    let tableauTrieMarque = [...marques].sort((a, b) =>
      a.brand.localeCompare(b.brand, "fr", { sensitivity: "base" })
    );
    affiche(tableauTrieMarque)
  })
}

//rôle : trier le document par quantitée
//paramètre: marques
//Retour: rien
function trierQuantite(quantites) {
  let bouton = document.getElementById("btn2")
  bouton.addEventListener("click", () => {
    let tableauTrieQuantite = quantites.sort((a, b) => a.stock - b.stock);
    affiche(tableauTrieQuantite)
  })
}

//Rôle: rechercher un produit en tapant dans une barre de recherche
//Paramètre: téléphones
//retour: indiquer le téléphone si il est présent dans le titre ou dans la marque
function rechercherProduit(telephones) {
  //Créer une variable dans lequel se trouvera la barre de recherche
  let input = document.getElementById("searchInput");
  //Je pose le micro évenement input
  input.addEventListener("input", () => {
    //Je crée une variable dans lequel il y aura la recherche taper dans l'input
    let recherche = input.value;
    // Crée un nouveau tableau "resultats" contenant uniquement les téléphones qui correspondent à la recherche
    let resultats = telephones.filter(telephone => {
      // Récupère le titre du téléphone
      let titre = (telephone.title);
      // Récupère la marque du téléphone
      let marque = (telephone.brand);
      // Garde le téléphone si la recherche est présente dans le titre ou dans la marque
      return titre.includes(recherche) || marque.includes(recherche);
    });

    affiche(resultats);
  });
}

/*-----------------------*/