// main.js

// --- Mobile Menu Toggle ---
const menuButton = document.getElementById('menu-button');
const mobileMenu = document.getElementById('mobile-menu');
menuButton.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// --- Cart Sidebar ---
const cartButton = document.getElementById('cart-button');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCartButton = document.getElementById('close-cart');
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutButton = document.getElementById('checkout-button');

let cart = [];

cartButton.addEventListener('click', () => {
  cartSidebar.classList.remove('translate-x-full');
  cartSidebar.classList.add('translate-x-0');
  mobileMenu.classList.add('hidden');
});

closeCartButton.addEventListener('click', () => {
  cartSidebar.classList.add('translate-x-full');
  cartSidebar.classList.remove('translate-x-0');
});

// --- Checkout Modal ---
const checkoutModal = document.getElementById('checkout-modal');
const closeCheckoutButton = document.getElementById('close-checkout');
closeCheckoutButton.addEventListener('click', () => {
  checkoutModal.classList.add('hidden');
});

checkoutButton.addEventListener('click', () => {
  checkoutModal.classList.remove('hidden');
  cartSidebar.classList.add('translate-x-full');
});

// --- Cart Functions ---
function updateCartDisplay() {
  cartItemsContainer.innerHTML = '';
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="text-pink-500 text-center">Your cart is empty.</p>';
    checkoutButton.disabled = true;
    cartTotal.textContent = '₱0.00';
    cartCount.textContent = '0';
    return;
  }

  let total = 0;
  cart.forEach((item) => {
    total += item.price * item.quantity;

    const itemDiv = document.createElement('div');
    itemDiv.className = 'flex items-center justify-between border-b border-pink-200 pb-2';
    itemDiv.innerHTML = `
      <div class="flex items-center space-x-4">
        <img src="${item.image}" alt="${item.alt}" class="w-16 h-16 object-cover rounded-md">
        <div>
          <h4 class="text-pink-700 font-semibold">${item.name}</h4>
          <p class="text-pink-500 text-sm">₱${item.price.toFixed(2)} x ${item.quantity}</p>
        </div>
      </div>
      <button class="text-pink-600 hover:text-pink-900 font-bold remove-item" data-id="${item.id}">×</button>
    `;
    cartItemsContainer.appendChild(itemDiv);
  });

  cartTotal.textContent = `₱${total.toFixed(2)}`;
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  checkoutButton.disabled = false;

  document.querySelectorAll('.remove-item').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.dataset.id);
      cart = cart.filter((item) => item.id !== id);
      updateCartDisplay();
    });
  });
}

// --- Add to Cart Buttons ---
document.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const id = parseInt(e.target.dataset.id);
    const productCard = e.target.closest('article');
    const name = productCard.querySelector('h3').textContent.trim();
    const price = parseFloat(productCard.querySelector('.text-xl').textContent.replace('₱', ''));
    const image = productCard.querySelector('img').src;
    const alt = productCard.querySelector('img').alt;

    const existingItem = cart.find((item) => item.id === id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({ id, name, price, image, alt, quantity: 1 });
    }

    updateCartDisplay();
  });
});

// --- Billing Address Toggle ---
const sameAsShipping = document.getElementById('sameAsShipping');
const billingFields = document.getElementById('billing-address-fields');

sameAsShipping.addEventListener('change', () => {
  billingFields.classList.toggle('hidden', sameAsShipping.checked);
});

// --- Checkout Form Submission ---
const checkoutForm = document.getElementById('checkout-form');
checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('🎀 Thank you for your purchase! Your order has been placed successfully.');
  cart = [];
  updateCartDisplay();
  checkoutModal.classList.add('hidden');
});
