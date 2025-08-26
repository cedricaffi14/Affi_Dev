// Données des produits
const products = [
    {
        id: 1,
        title: "Smartphone Haut de Gamme 128GB",
        price: 699.99,
        rating: 4.5,
        ratingCount: 1245,
        image: "https://via.placeholder.com/250x200?text=Smartphone"
    },
    {
        id: 2,
        title: "Écouteurs Sans Fil Bluetooth",
        price: 129.99,
        rating: 4.2,
        ratingCount: 876,
        image: "https://via.placeholder.com/250x200?text=Écouteurs"
    },
    {
        id: 3,
        title: "Montre Connectée Étanche",
        price: 199.99,
        rating: 4.7,
        ratingCount: 1562,
        image: "https://via.placeholder.com/250x200?text=Montre"
    },
    {
        id: 4,
        title: "Enceinte Bluetooth Portable",
        price: 89.99,
        rating: 4.3,
        ratingCount: 654,
        image: "https://via.placeholder.com/250x200?text=Enceinte"
    },
    {
        id: 5,
        title: "Casque Gaming avec Micro",
        price: 149.99,
        rating: 4.6,
        ratingCount: 1123,
        image: "https://via.placeholder.com/250x200?text=Casque"
    },
    {
        id: 6,
        title: "Clavier Mécanique RGB",
        price: 109.99,
        rating: 4.4,
        ratingCount: 782,
        image: "https://via.placeholder.com/250x200?text=Clavier"
    },
    {
        id: 7,
        title: "Souris Gaming Ergonomique",
        price: 79.99,
        rating: 4.1,
        ratingCount: 543,
        image: "https://via.placeholder.com/250x200?text=Souris"
    },
    {
        id: 8,
        title: "Disque Dur Externe 1TB",
        price: 59.99,
        rating: 4.0,
        ratingCount: 432,
        image: "https://via.placeholder.com/250x200?text=Disque+Dur"
    }
];

// Nouveautés (les 4 premiers produits inversés)
const newArrivals = [...products].reverse().slice(0, 4);

// Panier
let cart = [];

// DOM Elements
const productsContainer = document.querySelector('.products');
const newArrivalsContainer = document.querySelector('.new-arrivals');
const cartCountElement = document.querySelector('.cart-count');
const priceRange = document.getElementById('priceRange');
const ratingFilters = document.querySelectorAll('.rating-filter input[type="radio"]');

// Afficher les produits
function displayProducts(products, container) {
    container.innerHTML = '';
    
    products.forEach(product => {
        const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
        
        const productElement = document.createElement('div');
        productElement.className = 'product-card';
        productElement.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">${product.price.toFixed(2)} €</div>
                <div class="product-rating">
                    <span class="stars">${stars}</span>
                    <span class="rating-count">(${product.ratingCount})</span>
                </div>
                <button class="add-to-cart" data-id="${product.id}">Ajouter au panier</button>
            </div>
        `;
        
        container.appendChild(productElement);
    });
    
    // Ajouter les événements aux boutons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', addToCart);
    });
}

// Ajouter au panier
function addToCart(e) {
    const productId = parseInt(e.target.getAttribute('data-id'));
    const product = products.find(p => p.id === productId);
    
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }
        
        updateCartCount();
        showAddedToCartMessage(product.title);
    }
}

// Mettre à jour le compteur du panier
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountElement.textContent = totalItems;
}

// Afficher un message quand un produit est ajouté
function showAddedToCartMessage(productTitle) {
    const message = document.createElement('div');
    message.className = 'cart-message';
    message.innerHTML = `
        <div class="cart-message-content">
            <i class="fas fa-check-circle"></i>
            <span>${productTitle} a été ajouté au panier</span>
        </div>
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        message.classList.remove('show');
        setTimeout(() => {
            message.remove();
        }, 300);
    }, 3000);
}

// Filtrer les produits par prix
priceRange.addEventListener('input', filterProducts);

// Filtrer les produits par note
ratingFilters.forEach(filter => {
    filter.addEventListener('change', filterProducts);
});

// Fonction de filtrage
function filterProducts() {
    const maxPrice = parseInt(priceRange.value);
    const selectedRating = document.querySelector('.rating-filter input[type="radio"]:checked')?.value;
    
    let filteredProducts = [...products];
    
    // Filtrer par prix
    filteredProducts = filteredProducts.filter(product => product.price <= maxPrice);
    
    // Filtrer par note si une note est sélectionnée
    if (selectedRating) {
        filteredProducts = filteredProducts.filter(product => product.rating >= parseInt(selectedRating));
    }
    
    displayProducts(filteredProducts, productsContainer);
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    displayProducts(products, productsContainer);
    displayProducts(newArrivals, newArrivalsContainer);
    
    // Ajouter du style pour le message du panier
    const style = document.createElement('style');
    style.textContent = `
        .cart-message {
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background-color: #fff;
            padding: 10px 20px;
            border-radius: 5px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
            opacity: 0;
            transition: opacity 0.3s ease;
            z-index: 1000;
        }
        
        .cart-message.show {
            opacity: 1;
        }
        
        .cart-message-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .cart-message i {
            color: #26a541;
            font-size: 1.2rem;
        }
    `;
    document.head.appendChild(style);
});