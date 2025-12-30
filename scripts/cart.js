import { arrCart } from "./data.js";

const cartSection = document.querySelector(".section-cart");
const headerSection = document.querySelector(".header__section");
const mainSection = document.querySelector(".section-main");
const shortcutSection = document.querySelector(".section-shortcut");
const body = document.querySelector("body");

cartSection.addEventListener("click", (e) => {
  if (e.target.classList.contains("cart")) {
    cartSection.style.position = "fixed";
    cartSection.style.bottom = "50%";
    cartSection.style.right = "50%";
    cartSection.style.transform = "translate(50%, 50%)";
    cartSection.style.maxWidth = "120rem";
    cartSection.style.width = "90%";
    cartSection.style.height = "88vh";
    cartSection.style.zIndex = "1000";
    cartSection.style.padding = "1rem";
    body.style.overflow = "hidden";
    headerSection.classList.add("u-blur");
    mainSection.classList.add("u-blur");
    shortcutSection.classList.add("u-blur");
    const html = `
        <img class="cart" src="svgs/cart3.svg" alt="cart">  
        <div class="cart-main">
          <div class="u-flex-h">
            <div class="card-heading heading-tertiary cart-text">Cart</div>
            <img class="cart-close-icon" src="svgs/x.svg" alt="cart-close">  
          </div>
          <div class="cart-details-section">
            <div class="cart-items">
            </div>
            <div class="horizontal-line-cart"></div>
            <div class="cart-billing"></div>
          </div>
        </div>
   `;
    cartSection.innerHTML = html;
    const cartMain = document.querySelector(".cart-main");
    cartMain.style.opacity = "0";
    setTimeout(() => {
      cartMain.style.opacity = "1";
    }, 300)

    const cartItems = document.querySelector(".cart-items");
    let itemHTML = "";
    arrCart.forEach((item) => {
      console.log("Cart item")
      itemHTML += `
              <div class="cart-item">
                <div class="item-top-details">
                  <img class="remove-item-icon" src="svgs/plus-circle-fill.svg">
                  <div class="item-img">
                    <img src="imgs/removed-jhola2.png">
                  </div>
                  <div class="item-size-type">
                    <div class="item-name heading-tertiary">Non-Woven Bag</div>
                    <div class="u-flex-h">
                      <div class="item-type" >Without print</div>
                      <div class="item-size" >9 X 12</div>
                    </div>
                  </div>
                </div>
                <div class="item-bottom-details">
                  <div class="item-price" >Price: ₹160</div>
                  <div class="quantity-btn">
                    <span class="minus-btn">&#8722</span>
                    <span class="quantity-text">1</span>
                    <span class="plus-btn">&#43</span>
                  </div>
                </div>
              </div>
       `;
    })
    cartItems.innerHTML = itemHTML;

  } else if (e.target.classList.contains("cart-close-icon")) {
    const cartMain = document.querySelector(".cart-main");
    cartSection.style.position = "fixed";
    cartSection.style.bottom = "5rem";
    cartSection.style.right = "2rem";
    cartSection.style.maxWidth = "auto";
    cartSection.style.width = "6rem";
    cartSection.style.height = "6rem";
    cartSection.style.zIndex = "1";
    cartSection.style.padding = "0";
    cartSection.style.transform = "scale(1)";
    cartMain.style.opacity = "0";
    body.style.overflow = "visible";
    headerSection.classList.remove("u-blur");
    mainSection.classList.remove("u-blur");
    shortcutSection.classList.remove("u-blur");
    const html = `
      <img class="cart" src="svgs/cart3.svg" alt="cart">
    `;
    setTimeout(() => {
      cartSection.innerHTML = html;
    }, 590)
  } else if (e.target.classList.contains("minus-btn")) {


    const quantityText = document.querySelector(".quantity-text");
    const quantity = Number(quantityText.innerText);
    if (quantity > 1) {
      quantityText.innerText = String(quantity - 1);
    }
  } else if (e.target.classList.contains("plus-btn")) {
    const quantityText = document.querySelector(".quantity-text");
    const quantity = Number(quantityText.innerText);
    quantityText.innerText = String(quantity + 1);
  }
});
