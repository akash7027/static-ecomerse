// Load cart from localStorage or start empty
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Function to add items to cart
function addToCart(name, price) {
  cart.push({ name: name, price: price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Update cart count in header
function updateCartCount() {
  let cartCountElement = document.getElementById("cart-count");
  if (cartCountElement) {
    cartCountElement.innerText = cart.length;
  }
}

// Show cart items in cart.html
function showCartItems() {
  let cartItemsElement = document.getElementById("cart-items");
  let totalElement = document.getElementById("cart-total");

  if (cartItemsElement && totalElement) {
    cartItemsElement.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
      let li = document.createElement("li");
      li.textContent = item.name + " - $" + item.price;
      cartItemsElement.appendChild(li);
      total += item.price;
    });

    totalElement.innerText = total;
  }
}

// Run functions when page loads
updateCartCount();
showCartItems();

// 🔍 Search products by name
function searchProducts() {
  let input = document.getElementById("search").value.toLowerCase();
  let products = document.getElementsByClassName("product");

  for (let i = 0; i < products.length; i++) {
    let productName = products[i].getElementsByTagName("h3")[0].innerText.toLowerCase();

    if (productName.includes(input)) {
      products[i].style.display = "block";
    } else {
      products[i].style.display = "none";
    }
  }
}

