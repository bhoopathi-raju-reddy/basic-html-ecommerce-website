const CART_KEY = 'kleCommerceCart';
const products = {
  detergent: { id: 'detergent', name: 'Power Wash Detergent', price: 1500 },
  shirt: { id: 'shirt', name: 'Classic Cotton Shirt', price: 250 },
  rice: { id: 'rice', name: 'Golden Grain Rice', price: 2500 },
  mobile: { id: 'mobile', name: 'Smart Connect Mobile', price: 15000 }
};

function getCart() {
  const stored = localStorage.getItem(CART_KEY);
  return stored ? JSON.parse(stored) : {};
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getCartCount() {
  const cart = getCart();
  return Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
}

function addToCart(id) {
  const cart = getCart();
  if (!cart[id]) {
    cart[id] = { ...products[id], quantity: 0 };
  }
  cart[id].quantity += 1;
  saveCart(cart);
  updateCartCount();
}

function removeFromCart(id) {
  const cart = getCart();
  if (!cart[id]) return;
  delete cart[id];
  saveCart(cart);
  updateCartCount();
}

function updateCartCount() {
  const count = getCartCount();
  const countEl = document.getElementById('cart-count');
  if (countEl) {
    countEl.textContent = count;
  }
}

function renderCartList() {
  const listEl = document.getElementById('cart-list');
  const checkoutLink = document.getElementById('checkout-link');
  if (!listEl) return;

  const cart = getCart();
  const entries = Object.values(cart);
  listEl.innerHTML = '';

  if (entries.length === 0) {
    listEl.innerHTML = '<p>Your cart is empty. Add products from the home page.</p>';
    if (checkoutLink) {
      checkoutLink.style.display = 'none';
    }
    return;
  }

  entries.forEach(item => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <div>
        <strong>${item.name}</strong> &times; ${item.quantity}
      </div>
      <div>
        <span>₹${item.price * item.quantity}</span>
        <button class="remove-button" data-id="${item.id}">Remove</button>
      </div>
    `;
    listEl.appendChild(row);
  });

  const total = entries.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalRow = document.createElement('div');
  totalRow.className = 'cart-item';
  totalRow.innerHTML = `<div><strong>Total</strong></div><div><span>₹${total}</span></div>`;
  listEl.appendChild(totalRow);

  if (checkoutLink) {
    checkoutLink.style.display = 'block';
  }
}

function renderBuySummary() {
  const summaryEl = document.getElementById('buy-summary');
  if (!summaryEl) return;
  const cart = getCart();
  const entries = Object.values(cart);
  summaryEl.innerHTML = '';

  if (entries.length === 0) {
    summaryEl.innerHTML = '<p>Your cart is empty. Add products on the home page before buying.</p>';
    return;
  }

  const list = document.createElement('div');
  list.innerHTML = '<p><strong>Selected items:</strong></p>';
  entries.forEach(item => {
    const productLine = document.createElement('p');
    productLine.textContent = `${item.name} - ₹${item.price} × ${item.quantity}`;
    list.appendChild(productLine);
  });

  const total = entries.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalLine = document.createElement('p');
  totalLine.innerHTML = `<strong>Total:</strong> ₹${total}`;

  const note = document.createElement('p');
  note.textContent = 'Shipping and payment details will be collected on the next step.';

  summaryEl.appendChild(list);
  summaryEl.appendChild(totalLine);
  summaryEl.appendChild(note);
}

function setupCartPage() {
  const listEl = document.getElementById('cart-list');
  if (!listEl) return;
  renderCartList();
  listEl.addEventListener('click', event => {
    const target = event.target;
    if (target.matches('.remove-button')) {
      event.preventDefault();
      const id = target.dataset.id;
      removeFromCart(id);
      renderCartList();
    }
  });
}

function setupHomePage() {
  document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      const id = button.dataset.id;
      addToCart(id);
    });
  });
}

function setupBuyPage() {
  renderBuySummary();
}

window.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  setupHomePage();
  setupCartPage();
  setupBuyPage();
});
