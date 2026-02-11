function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤️";

  const size = Math.random() * 0.7 + 0.8;
  heart.style.fontSize = size + "rem";

  const duration = Math.random() * 6 + 4;
  heart.style.animationDuration = duration + "s";

  const delay = Math.random() * 2;
  heart.style.animationDelay = delay + "s";

  heart.style.top = Math.random() * -20 + "vh";
  heart.style.left = Math.random() * -20 + "vw";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, (duration + delay) * 1000);
}

setInterval(createHeart, 350);


const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const responseText = document.getElementById("responseText");

const telegramUser = "MetaforaTheGreatest";

yesBtn.addEventListener("click", () => {
  const message = "Я согласна пойти с тобой на свидание! Да хоть на край света! Я тебя люблю! 💕";
  const url = `https://t.me/${telegramUser}?text=${encodeURIComponent(message)}`;

  responseText.textContent = "Урааа! 💕 Рад что ты выбрала мудрое решение..) 🥰";
  responseText.style.color = "#ffeb3b";
  responseText.style.fontWeight = "bold";
  responseText.style.fontSize = "1.3rem";

  yesBtn.style.transform = "scale(1.3)";
  setTimeout(() => yesBtn.style.transform = "scale(1)", 300);

  window.open(url, "_blank");
});

noBtn.addEventListener("click", () => {
  const message = "Денисик, извини пожалуйста, была неправа. Я каюсь, я плохая, я не заслуживаю жизни 😔";
  const url = `https://t.me/${telegramUser}?text=${encodeURIComponent(message)}`;

  responseText.textContent = "Очень жаль... 😔 Но кто-то до завтра не доживёт... ❤️";
  responseText.style.color = "#e0e0e0";

  window.open(url, "_blank");
});
