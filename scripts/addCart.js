import { arrBags, arrCart } from "./data.js";

const enterBtn = document.querySelector(".enter-btn");

enterBtn.addEventListener("click", () => {
  const addCartIcons = document.querySelectorAll(".add-cart-icon");

  addCartIcons.forEach((icon, index) => {
    icon.addEventListener("click", () => {
      const productId = icon.dataset.id;
      const product = arrBags.find((p) => p.id === productId);
      addToCart(product);
    })
  })
})

function addToCart(product) {
  const existing = arrCart.find((item) => {
    return item.id === product.id
  })

  if (existing) {
    existing.quantity++;
  } else {
    arrCart.push({
      ...product,
      quantity: 1
    })
  }
}