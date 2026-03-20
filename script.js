// Product Data
const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Phone", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 }
];

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display products
const productList = document.getElementById("product-list");

products.forEach(product => {
    productList.innerHTML += `
        <div class="product">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `;
});

// Add to cart
function addToCart(id) {
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

// Update cart count & total
function updateCart() {
    document.getElementById("cart-count").innerText = cart.length;

    let total = 0;

    cart.forEach(id => {
        const product = products.find(p => p.id === id);
        total += product.price;
    });

    document.getElementById("total").innerText = total;
}

// Initial load
updateCart();