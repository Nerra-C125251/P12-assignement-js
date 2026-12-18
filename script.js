const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;

  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
  affiche(products);

});

/*----Fonction d'affichage----*/

//Rôle: affiche dans le document les smartphones
//Paramètre: les smartphones, le fichier json contenant les smartphones
//retour: Rien

function affiche (telephones){
//je récupère la balise section avec l'id productsContainer
  let section = document.getElementById("productsContainer")
//remettre la section à 0
  section.innerHTML = ""
//Je parcours mon tableau:
//Pour chacune des téléphones.
telephones.forEach(telephone=>{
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
              <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
            </button>`
    //Je l'envoie dans le document là où je souhaite l'afficher
    //Je rajoute le template dans la selection
    section.innerHTML += template
})
}

/*------------------------------*/

