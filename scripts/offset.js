const logo = document.querySelector(".logo");
const arrowDown = document.querySelector(".arrow-down");
const headerSection = document.querySelector(".header__section");
const headerSectionInner = document.querySelector(".header__section-inner");
const messageSection = document.querySelector(".section-message");
const showDetails = document.querySelector(".show-details");
const radioList = document.querySelector(".color-radio-list");
let headerAdded = false;

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 20 && headerAdded === false) {
    headerSectionInner.style.transform = "translateY(-3rem)"
    messageSection.style.top = "6.6rem";
    showDetails.style.transform = "scale(0.9) translateX(-2rem)";
    radioList.style.transform = "scale(.9)";
    messageSection.style.animation = "toTopShort 1s"
    headerAdded = true;
  }
})
window.addEventListener("scroll", () => {
  if (window.pageYOffset <= 20 && headerAdded === true) {
    headerSectionInner.style.transform = "translateY(0rem)"
    messageSection.style.top = "10rem";
    showDetails.style.transform = "scale(1) translateX(0rem)";
    radioList.style.transform = "scale(1)";
    messageSection.style.animation = "toBottomShort 1s"
    headerAdded = false;
  }
})
