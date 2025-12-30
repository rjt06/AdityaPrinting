const boxes = document.querySelectorAll(".scroll-x");

boxes.forEach((box, index) => {
  box.addEventListener("wheel", function (e) {
    e.preventDefault();
    box.scrollLeft += e.deltaY;  // vertical wheel ko horizontal me convert
  });
})

const headerSection = document.querySelector(".header__section");
const mainSection = document.querySelector(".section-main");
const closeBtn = document.querySelector(".close-btn");
const mainLogo = document.querySelector(".js-main-logo");
const showDetails = document.querySelector(".show-details");
const detailSection = document.querySelector(".section-owner-details");
const shortcutSection = document.querySelector(".section-shortcut");
const body = document.querySelector("body");

showDetails.addEventListener("click", () => {
  body.style.overflow = "hidden";
  headerSection.classList.add("u-blur");
  mainSection.classList.add("u-blur");
  shortcutSection.classList.add("u-blur");
  detailSection.classList.remove("u-hidden");
  detailSection.style.animation = "toTop 1.6s";
})

closeBtn.addEventListener("click", () => {
  body.style.overflow = "visible";
  headerSection.classList.remove("u-blur");
  mainSection.classList.remove("u-blur");
  shortcutSection.classList.remove("u-blur");
  detailSection.style.animation = "toBottom .4s";
  setTimeout(() => {
    detailSection.classList.add("u-hidden");
  }, 390);
})


function setTheme(values) {
  Object.entries(values).forEach(([Key, value]) => {
    document.documentElement.style.setProperty(Key, value);
  })
}

document.addEventListener("click", () => {
  // const tapSound = document.querySelector(".tap-sound");
  // tapSound.currentTime = 0.0522;
  // tapSound.play();
  // tapSound.volume = 0.1;

  if (navigator.vibrate) {
    navigator.vibrate(50);
  }
})

const radios = document.querySelectorAll('input[name="color-input"]');

radios.forEach((radio) => {
  radio.addEventListener("change", () => {
    switch (radio.value) {
      case "light":
        setTheme({
          '--color-primary': 'hsla(190, 80%, 35%)',
          '--color-primary-alpha': 'hsla(190, 80%, 35%, .7)',
          // 
          '--color-bg-front-face': 'hsla(190, 50%, 70%)',
          '--color-bg-back-face': 'var(--color-primary)',
          // 
          '--color-bg-big-card': 'hsl(190, 100%, 99%)',
          '--color-background': 'hsl(190, 100%, 95%)',
          '--color-shadow-very-light': 'hsl(190, 50%, 85%)',
          '--color-shadow-light': 'hsl(190, 50%, 80%)',
          '--color-shadow-dark': 'hsl(190, 50%, 70%)',
          '--color-shadow-very-dark': 'hsl(190, 50%, 40%)',
        })
        document.querySelector(".small-box").style.backgroundColor = "hsl(0, 0%, 100%)";
        document.querySelectorAll(".text-color").forEach((e) => {
          e.style.color = "hsl(0, 0%, 20%)";
        })
        document.querySelectorAll(".price-label-1").forEach((e) => {
          e.style.color = "var(--color-background)"
        });
        document.querySelectorAll(".price-label-2").forEach((e) => {
          e.style.color = "var(--color-background)"
        });
        break;
      case "medium":
        setTheme({
          '--color-primary': 'hsl(4, 99%, 66%)',
          '--color-primary-alpha': 'hsla(4, 99%, 66%, 0.7)',
          // 
          '--color-bg-front-face': 'hsl(29, 79%, 72%)',
          '--color-bg-back-face': 'hsl(4, 99%, 66%)',
          // 
          '--color-bg-big-card': 'hsl(76, 57%, 95%)',
          '--color-background': 'hsl(76, 57%, 91%)',
          '--color-shadow-very-light': 'hsl(76, 40%, 80%)',
          '--color-shadow-light': 'hsl(76, 40%, 75%)',
          '--color-shadow-dark': 'hsl(76, 40%, 70%)',
          '--color-shadow-very-dark': 'hsl(76, 40%, 30%)',
        })
        document.querySelector(".small-box").style.backgroundColor = "hsl(0, 0%, 100%)";
        document.querySelectorAll(".text-color").forEach((e) => {
          e.style.color = "hsl(0, 0%, 20%)";
        })
        document.querySelectorAll(".price-label-1").forEach((e) => {
          e.style.color = "var(--color-background)"
        });
        document.querySelectorAll(".price-label-2").forEach((e) => {
          e.style.color = "var(--color-background)"
        });
        break;
      case "dark":
        setTheme({
          '--color-primary': 'hsl(228, 2%, 20%)',
          '--color-primary-alpha': 'hsla(240, 2%, 20%, 0.7)',
          // 
          '--color-bg-front-face': 'hsl(0, 0%, 15%)',
          '--color-bg-back-face': 'hsl(140, 38%, 28%)',
          // 
          '--color-bg-big-card': 'hsl(34, 7%, 19%)',
          '--color-background': 'hsl(0, 0%, 5%)',
          '--color-shadow-very-light': 'hsl(0, 0%, 0%)',
          '--color-shadow-light': 'hsl(0, 0%, 0%)',
          '--color-shadow-dark': 'hsl(0, 0%, 0%)',
          '--color-shadow-very-dark': 'hsl(0, 0%, 0%)',
        })
        document.querySelector(".small-box").style.backgroundColor = "hsl(0, 0%, 30%)";
        document.querySelectorAll(".text-color").forEach((e) => {
          e.style.color = "hsl(0, 0%, 90%)";
        })
        document.querySelectorAll(".price-label-1").forEach((e) => {
          e.style.color = "hsl(0, 0%, 90%)"
        });
        document.querySelectorAll(".price-label-2").forEach((e) => {
          e.style.color = "hsl(0, 0%, 90%)"
        });
        break;
    }
  })
})