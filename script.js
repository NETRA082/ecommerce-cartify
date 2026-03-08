const API_URL = 'http://localhost:5000/api';

function openModal() {
    document.getElementById('heroModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('heroModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('heroModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

async function fetchProducts() {
    try {
        const response = await fetch(`${API_URL}/products`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        document.getElementById('productGrid').innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
    }
}

function displayProducts(products) {
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = '';
    products.forEach(product => {
        productGrid.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button class="btn-success" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">🛒 Add to Cart</button>
            </div>
        `;
    });
}

async function addToCart(productId, productName, price) {
    try {
        const response = await fetch(`${API_URL}/cart`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId, productName, price, quantity: 1 })
        });
        if (response.ok) alert(`✅ ${productName} added to cart!`);
    } catch (error) {
        console.error('Error adding to cart:', error);
        alert('❌ Error adding to cart.');
    }
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});

window.addEventListener('DOMContentLoaded', fetchProducts);