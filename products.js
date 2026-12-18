/*----Récupération de l'url et l'id----*/

// je recupere les parametres dans l'url
let params = new URLSearchParams(window.location.search);

// je recupere l'id 
let id = params.get('id')
console.log(id)

/*------------------------------------*/

/*---- Récupérer les produits en fonctions du JSON----*/

// appeller l'api et recuperer les produits
const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(rep=>{return rep.json()})
// ENSUITE .... 
.then(data=>{
    console.log(data)
    products = data.products;
    // ENSUITE : une fois que j'ai ma data , je filtre pour ne garder que LE produit que je souhaite afficher
    // je prends les produits un par un :
    products.forEach(produit=>{
        // si toi produit tu as l'id qui m'interesse je t'affiche :
        if(id == produit.id){
            // je t'affiche
            console.log(produit)
            afficheLeProduit(produit)
        }
    })  
})
/*-------------------------------------------------------------------*/

// role : affiche le détail du produit dans une section qui a l'id du produit
// parametre : p, l'objet produit qui m'interesse
//retour: aucun
function afficheLeProduit(p){
    // recuperer la bonne section dans le document
    let section = document.getElementById("affichagephone")
    // construire de bout de template
    let template =`<section class="product-gallery" aria-label="Images du produit">
        <div class="product-main-image">
          <img src="${p.images[2]}" alt="iPhone 5s, vue principale">
        </div>
        <div class="product-thumbnails" aria-label="Autres vues du produit">
          <img src="${p.images[0]}" alt="${p.title}, vue 1">
          <img src="${p.images[1]}" alt="${p.title}, vue 2">
          <img src="${p.images[2]}" alt="${p.title}, vue 3">
        </div>
      </section>

      <section class="product-summary">
        <p class="product-brand">${p.brand}</p>
        <h1 id="product-title">${p.title}</h1>

        <div class="product-rating" aria-label="Note : ${p.rating} sur 5">
          <span class="rating-stars" aria-hidden="true">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-regular fa-star"></i>
            <i class="fa-regular fa-star"></i>
          </span>
          <span>${p.rating} / 5</span>
        </div>

        <p class="product-price">${p.price}€</p>
        <p class="product-availability"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock — ${p.stock} disponibles</p>
        <p class="product-short-description">${p.description}</p>

        <div class="product-purchase">
          <div class="product-quantity">
            <label for="quantity">Quantité</label>
            <input id="quantity" name="quantity" type="number" min="1" max="25" value="1">
          </div>
          <button class="button button-primary product-add-button" type="button">
            <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
            Ajouter au panier
          </button>
        </div>
        <p class="product-reference">Référence produit : 121</p>
      </section>`
    // ajouter le contenu HTML dans la section
    section.innerHTML += template
}