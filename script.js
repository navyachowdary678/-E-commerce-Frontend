// 20 PRODUCT DATA WITH IMAGES
const products = [
    { id: 1, name: "iPhone 14 Pro", price: "₹1,12,999", img: "https://m.media-amazon.com/images/I/61XO4bORHUL._SL1500_.jpg" },
    { id: 2, name: "Samsung Galaxy S23", price: "₹74,999", img: "https://m.media-amazon.com/images/I/71Sa3dqTqzL._SL1500_.jpg" },
    { id: 3, name: "Redmi Note 12", price: "₹14,999", img: "https://m.media-amazon.com/images/I/71tCOhEigtL._SL1500_.jpg" },

    
    { id: 6, name: "Lenovo IdeaPad Slim 3", price: "₹38,999", img: "https://m.media-amazon.com/images/I/71k3gOik46L._SL1500_.jpg" },

    { id: 7, name: "Sony WH-1000XM4 Headphones", price: "₹24,999", img: "https://m.media-amazon.com/images/I/71o8Q5XJS5L._SL1500_.jpg" },
    
    { id: 15, name: "Lenovo laptop", price: "₹4699", img: "lenovo.WEBP"},

    
];

// Render Products
const productList = document.getElementById("product-list");

function displayProducts(list) {
    productList.innerHTML = "";
    list.forEach(p => {
        productList.innerHTML += `
        <div class="product">
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>`;
    });
}

displayProducts(products);

// CART SYSTEM
let cart = [];

function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    document.getElementById("cart-count").innerText = cart.length;
    updateCartUI();
}

function updateCartUI() {
    let list = document.getElementById("cart-items");
    list.innerHTML = "";
    cart.forEach(p => {
        list.innerHTML += `<li>${p.name} - ${p.price}</li>`;
    });
}

function toggleCart() {
    document.getElementById("cart-popup").classList.toggle("open");
}

// SEARCH FUNCTION
function searchProducts() {
    let text = document.getElementById("search").value.toLowerCase();
    let filtered = products.filter(p => p.name.toLowerCase().includes(text));
    displayProducts(filtered);
}
