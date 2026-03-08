const API_URL = 'http://localhost:5000/api';

async function loadCheckout() {
    try {
        const response = await fetch(`${API_URL}/cart`);
        const cartItems = await response.json();
        displayCheckoutItems(cartItems);
    } catch (error) {
        console.error('Error loading checkout:', error);
    }
}

function displayCheckoutItems(items) {
    const checkoutDiv = document.getElementById('checkoutItems');
    const totalSpan = document.getElementById('checkoutTotal');
    
    if (items.length === 0) {
        checkoutDiv.innerHTML = '<p>No items in cart</p>';
        totalSpan.textContent = '₹0';
        return;
    }

    let total = 0;
    checkoutDiv.innerHTML = '';
    
    items.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        checkoutDiv.innerHTML += `
            <div class="checkout-item">
                <span>${item.productName} (x${item.quantity})</span>
                <span>₹${itemTotal}</span>
            </div>
        `;
    });
    
    const tax = total * 0.18;
    total += tax;
    totalSpan.textContent = `₹${total.toFixed(0)}`;
}

document.getElementById('checkoutForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        zip: document.getElementById('zip').value,
        cardNumber: document.getElementById('cardNumber').value,
        expiry: document.getElementById('expiry').value,
        cvv: document.getElementById('cvv').value
    };
    
    // Simulate order placement
    alert(`🎉 Order placed successfully!\n\nThank you ${formData.name}!\nYour order will be delivered to ${formData.address}, ${formData.city}.\n\nTotal: ₹${document.getElementById('checkoutTotal').textContent}`);
    
    // Clear cart
    fetch(`${API_URL}/cart`, { method: 'DELETE' }).then(() => {
        window.location.href = 'index.html';
    });
});

window.addEventListener('DOMContentLoaded', loadCheckout);