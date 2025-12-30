import { user, formatedUserName } from "./user.js";
import { arrBags } from "./data.js";

const firstSection = document.querySelector(".js-section-1");

const enterBtn = document.querySelector(".enter-btn");
enterBtn.addEventListener("click", () => {
  arrBags.forEach((bag) => {
    const withoutPrint = `https://wa.me/918707760035?text=Hi 👋, *I am ${formatedUserName(user.name)}*
    \`Size - ${bag.size} inches\`. 
    \`Type - Without Print\`.
    \`Minimum Quantity - 10KG\`.`;
    const singleSidePrint = `https://wa.me/918707760035?text=Hi 👋, *I am ${formatedUserName(user.name)}*
    \`Size - ${bag.size} inches\`. 
    \`Type - Without Print\`.
    \`Minimum Quantity - 10KG\`.`;
    const doubleSidePrint = `https://wa.me/918707760035?text=Hi 👋, *I am ${formatedUserName(user.name)}*
    \`Size - ${bag.size} inches\`. 
    \`Type - Without Print\`.
    \`Minimum Quantity - 10KG\`.`;
    const html = ` 
                  <div class="flip-card">
                    <div class="flip-card-inner">
                      <div class="front-face">
                        <div class="price-label">
                          <div class="price-label-1 text-color">Single Side Print - ${bag.sspPrice}</div>
                          <div class="price-label-2 text-color">Double Side Print - ${bag.dspPrice}</div>
                        </div>
                        <div class="size-label">${bag.size}</div>
                        <div class="price-label-3">${bag.regularPrice}</div>
                        <img class="jhola" src=${bag.image} alt="">
                        <button class="btn order-btn">Order</button>
                      </div>
                      <div class="back-face">
                        <ul>
                          <li><a href="${withoutPrint}">Without Print</a></li>
                          <li><a href="${singleSidePrint}">Single Side Print</a></li>
                          <li><a href="${doubleSidePrint}">Double Side Print</a></li>
                        </ul>
                        <button data-id=${bag.id} class="add-cart-icon">
                          <img class="add-icon" src="svgs/plus-circle-fill.svg" alt="add">
                          <img class="add-cart" src="svgs/cart3.svg" alt="add-cart">
                        </button>
                      </div>
                    </div>
                  </div>
                `;
    firstSection.insertAdjacentHTML("beforeend", html);
  });
})

