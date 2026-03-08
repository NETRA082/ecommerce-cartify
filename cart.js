const API_URL = 'http://localhost:5000/api';

async function fetchCart() {
    try {
        const response = await fetch(`${API_URL}/cart`);
        const cartItems = await response.json();
        displayCart(cartItems);
    } catch (error) {
        console.error('Error fetching cart:', error);
    }
}

function displayCart(items) {
    const cartDiv = document.getElementById('cartItems');
    const emptyDiv = document.getElementById('cartEmpty');
    const summaryDiv = document.getElementById('cartSummary');
    
    if (items.length === 0) {
        cartDiv.innerHTML = '';
        emptyDiv.style.display = 'block';
        summaryDiv.style.display = 'none';
        return;
    }

    emptyDiv.style.display = 'none';
    summaryDiv.style.display = 'block';

    let subtotal = 0;
    cartDiv.innerHTML = '';
    
    items.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        cartDiv.innerHTML += `
            <div class="cart-item">
                <div class="item-details">
                    <h3>${item.productName}</h3>
                    <p class="item-price">₹${item.price}</p>
                </div>
                <div class="item-quantity">
                    <label>Qty:</label>
                    <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.productId}, this.value)">
                </div>
                <div class="item-total">
                    <p>₹${itemTotal}</p>
                </div>
                <button class="btn-remove" onclick="removeFromCart(${item.productId})">🗑️ Remove</button>
            </div>
        `;
    });
    
    const tax = subtotal * 0.18; // GST 18%
    const total = subtotal + tax;
    
    document.getElementById('subtotal').textContent = `₹${subtotal}`;
    document.getElementById('tax').textContent = `₹${tax.toFixed(0)}`;
    document.getElementById('cartTotal').textContent = `₹${total.toFixed(0)}`;
}

async function removeFromCart(productId) {
    try {
        await fetch(`${API_URL}/cart/${productId}`, { method: 'DELETE' });
        fetchCart();
    } catch (error) {
        console.error('Error removing item:', error);
    }
}

function updateQuantity(productId, quantity) {
    alert('Quantity update feature coming soon!');
    fetchCart();
}

function checkout() {
    alert('🎉 Proceeding to checkout...\nThis feature is under development.');
}

window.addEventListener('DOMContentLoaded', fetchCart);
function checkout() {
    window.location.href = 'checkout.html';
}
