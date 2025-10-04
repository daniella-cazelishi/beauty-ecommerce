const addToCartButtons = document.querySelectorAll(".add-to-cart");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
let cart = [];

addToCartButtons.forEach(button => {
  button.addEventListener("click", () => {
    const productCard = button.closest("div");
    const name = productCard.querySelector("h3").textContent;
    const price = parseFloat(productCard.querySelector(".text-pink-600").textContent.replace("₱", ""));
    cart.push({ name, price });
    updateCart();
  });
});

function updateCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price;
    const li = document.createElement("li");
    li.className = "flex justify-between border-b pb-2";
    li.innerHTML = `<span>${item.name}</span><span>₱${item.price}</span>`;
    cartItemsContainer.appendChild(li);
  });
  cartTotal.textContent = `Total: ₱${total}`;
}
