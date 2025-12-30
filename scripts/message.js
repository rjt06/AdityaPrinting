import { user, formatedUserName } from "./user.js";

const messageInputBox = document.querySelector(".message-box");
messageInputBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault;
    const message = `Hi, *I am ${formatedUserName(user.name)}*
${messageInputBox.value.trim()}`;
    const url = `https://wa.me918707760035/?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    messageInputBox.value = "";
  }
})
