
const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggleSidebar");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
  toggleBtn.textContent = sidebar.classList.contains("collapsed") ? "❯" : "❮";
});


document.getElementById("searchInput").addEventListener("keyup", function () {
  let input = this.value.toLowerCase();
  let products = document.querySelectorAll(".product-grid .product");

  products.forEach(product => {
    let name = product.querySelector("h3").innerText.toLowerCase();
    let desc = product.querySelector("p").innerText.toLowerCase();

    product.style.display =
      name.includes(input) || desc.includes(input) ? "block" : "none";
  });
});


function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBox(); 
}


function updateCartBox() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartBox = document.getElementById("cart");
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  if (!cartBox) return;

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    let li = document.createElement("li");
    li.textContent = `${item.name} x${item.qty} - ₨${item.price * item.qty}`;
    cartItems.appendChild(li);
    total += item.price * item.qty;
  });

  cartTotal.textContent = total.toFixed(2);
  cartBox.style.display = cart.length > 0 ? "block" : "none";
}


document.querySelectorAll(".product button").forEach(btn => {
  btn.addEventListener("click", () => {
    const product = btn.closest(".product");
    const name = product.querySelector("h3").innerText;
    const priceElement = product.querySelector(".price");

    let price = 0;
    if (priceElement) {
      price = parseFloat(priceElement.innerText.replace(/[^\d.]/g, ""));
    } else if (btn.dataset.price) {
      price = parseFloat(btn.dataset.price);
    }

    addToCart(name, price);
  });
});


updateCartBox();

document.getElementById("placeOrder").addEventListener("click", () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    alert("Your cart is empty. Add items before placing an order.");
    return;
  }

  
  localStorage.removeItem("cart"); 
  document.getElementById("orderMessage").style.display = "block";
  document.getElementById("cartTable").style.display = "none";
  document.getElementById("grandTotal").textContent = "";
});

