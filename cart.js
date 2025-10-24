// Sample products with images
const products = [
  { id: 1, name: "Laptop", price: 999, image: "https://m.media-amazon.com/images/I/510uTHyDqGL.jpg" },
  { id: 2, name: "Smartphone", price: 699, image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRDtINt-Ce48lr9aiecs7jsRIspRFBs1AHgkoqxd7ODMG4bgnXBfCKLsAOum7rUro4cGdEab8cLKZTVNfuK0Y0aq-ZzVFrNgH9G8NYtzCy0" },
  { id: 3, name: "WirelessEarbuds", price: 120, image: "https://images.unsplash.com/photo-1627989580309-bfaf3e58af6f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171" },
  { id: 4, name: "Bluetooth speaker", price: 200, image: "https://www.portronics.com/cdn/shop/files/Portronics_Resound_2_portable_Speaker_bluetooth.jpg?v=1736943285" },
  { id: 5, name: "Power Bank", price: 650, image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQLR03qUuoL8dRXCRWjNLTAFUwm7b2YekMgaNpwBvYQEoUf5fbLV51T2HprpsCHehgyiLHQmPG6oIctw0cDynkKNpWDsQYPqkz-sRybPffaNbCmdwa55ehjUQ" }
];

let cart = [];

const productsDiv = document.getElementById("products");
const cartDiv = document.getElementById("cart");
const totalDiv = document.getElementById("total");
const checkoutButton = document.getElementById("checkout"); // ✅ Make sure this button exists in HTML

function displayProducts() {
  productsDiv.innerHTML = "";
  products.forEach(product => {
    const productDiv = document.createElement("div");
    productDiv.className = "product";
    productDiv.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <div><strong>${product.name}</strong></div>
      <div>${product.price}</div>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productsDiv.appendChild(productDiv);
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const cartItem = cart.find(item => item.id === productId);

  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  displayCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  displayCart();
}

function displayCart() {
  cartDiv.innerHTML = "";
  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>Your cart is empty.</p>";
    totalDiv.textContent = "";
    return;
  }

  cart.forEach(item => {
    const cartItemDiv = document.createElement("div");
    cartItemDiv.className = "cart-item";
    cartItemDiv.innerHTML = `
      <div><strong>${item.name}</strong></div>
      <div>$${item.price} x ${item.quantity} = $${item.price * item.quantity}</div>
      <button onclick="removeFromCart(${item.id})">Remove</button>
    `;
    cartDiv.appendChild(cartItemDiv);
  });

  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  totalDiv.textContent = `Total: $${totalPrice}`;
}

// ✅ Corrected checkout button code
checkoutButton.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Your cart is empty.');
  } else {
    alert('Proceeding to checkout...');
  }
});

displayProducts();
displayCart();
