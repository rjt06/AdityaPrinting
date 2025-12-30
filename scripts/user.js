export const user = {};
export function formatedUserName(name) {
  let nameArr = [];
  const e = name.split(" ").forEach(element => {
    nameArr.push(element.charAt(0).toUpperCase() + element.slice(1).toLowerCase());
  });
  return nameArr.join(" ").trim();
}
export function formatedFirstName(name) {
  let nameArr = [];
  const e = name.split(" ").forEach(element => {
    nameArr.push(element.charAt(0).toUpperCase() + element.slice(1).toLowerCase());
  });
  return nameArr.at(0)
}


const messageInputBox = document.querySelector(".message-box");
const header = document.querySelector(".header");
const body = document.querySelector("body");
body.style.overflow = "hidden";
const m = document.createElement("div");
const html = `
  <section class="login-box">
    <div class="login-card">
      <input class="login-input" type="text" name="name" id="name" placeholder="Enter your name">
      <button class="enter-btn">Enter</button>
    </div>
  </section>
`;
m.innerHTML = html;
header.append(m)

const loginBox = document.querySelector(".login-box");
const loginInput = document.querySelector(".login-input");


const enterBtn = document.querySelector(".enter-btn");
enterBtn.addEventListener("click", () => {
  user.name = loginInput.value;
  const name = user.name;
  const formatedName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  messageInputBox.placeholder = `Hi ${formatedFirstName(user.name)}, Message here...`;
  loginBox.style.borderRadius = "50%";
  loginBox.style.width = "100rem";
  loginBox.style.height = "100rem";
  loginBox.style.transform = "translate(-50%, -50%) scale(0)";
  body.style.overflow = "visible";
  setTimeout(() => {
    m.innerHTML = "";
  }, 300)

})

