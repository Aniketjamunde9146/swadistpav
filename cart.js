let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Add item to cart
function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  alert(name + ' added to cart!');
}

// Update cart count on button
function updateCartCount() {
  const cartBtn = document.getElementById('cartBtn');
  if (cartBtn) {
    cartBtn.innerText = `Cart (${cart.length})`;
  }
}

// Show cart modal
if (document.getElementById('cartBtn')) {
  document.getElementById('cartBtn').onclick = function () {
    const cartItems = document.getElementById('cartItems');
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach((item) => {
      cartItems.innerHTML += `<li>${item.name} - ₹${item.price}</li>`;
      total += item.price;
    });
    document.getElementById('totalPrice').innerText = `Total: ₹${total}`;
    document.getElementById('cartModal').classList.remove('hidden');
    document.getElementById('cartModal').classList.add('flex');
  };
}

// Close cart
function closeCart() {
  document.getElementById('cartModal').classList.add('hidden');
}

// Checkout placeholder
function checkout() {
s}

// Run on page load
updateCartCount();
