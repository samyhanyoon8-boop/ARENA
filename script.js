// بيانات بوت تليجرام
const BOT_TOKEN = "9254939772:AAHXYHNI9vV-0A9ZKnZZu97xJDmGdW8OI2Y";
const CHAT_ID = "8939473750";

const gamesPage = document.getElementById("gamesPage");
const formPage = document.getElementById("formPage");
const gameTiles = document.querySelectorAll(".game-tile");
const backButton = document.getElementById("backButton");
const form = document.getElementById("registrationForm");
const result = document.getElementById("result");
const sendButton = document.getElementById("sendButton");

let selectedGame = "";
let selectedIcon = "🎮";

const gameIcons = {
  "PUBG Mobile": "🎯",
  "Free Fire": "🔥",
  "eFootball": "⚽"
};

function openForm(game) {
  selectedGame = game;
  selectedIcon = gameIcons[game] || "🎮";
  document.getElementById("selectedGameTitle").textContent = game;
  document.getElementById("chosenGameName").textContent = game;
  document.getElementById("chosenIcon").textContent = selectedIcon;

  gamesPage.classList.remove("active");
  formPage.classList.add("active");
  result.className = "result";
  result.textContent = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

gameTiles.forEach((tile) => {
  tile.addEventListener("click", () => openForm(tile.dataset.game));
});

backButton.addEventListener("click", () => {
  formPage.classList.remove("active");
  gamesPage.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const playerName = document.getElementById("playerName").value.trim();
  const playerId = document.getElementById("playerId").value.trim();
  const tournament = document.getElementById("tournament").value;

  if (!selectedGame || !playerName || !playerId || !tournament) {
    showResult("من فضلك كمّل كل البيانات المطلوبة.", "error");
    return;
  }

  if (BOT_TOKEN === "PUT_BOT_TOKEN_HERE" || CHAT_ID === "PUT_CHAT_ID_HERE") {
    showResult("بيانات البوت غير مضافة. افتح script.js وحط BOT_TOKEN و CHAT_ID.", "error");
    return;
  }

  const message =
    "🏆 طلب تسجيل بطولة جديد\n\n" +
    "🎮 اللعبة: " + selectedGame + "\n" +
    "👤 اسم اللاعب: " + playerName + "\n" +
    "🆔 Player ID: " + playerId + "\n" +
    "🏅 نوع البطولة: " + tournament;

  sendButton.disabled = true;
  sendButton.querySelector("span").textContent = "جاري الإرسال...";
  showResult("جاري إرسال طلبك إلى تليجرام...", "");

  try {
    const response = await fetch(
      "https://api.telegram.org/bot" + BOT_TOKEN + "/sendMessage",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text: message })
      }
    );

    const data = await response.json();
    if (!response.ok || !data.ok) {
      throw new Error(data.description || "تعذر إرسال الطلب");
    }

    showResult("✅ تم إرسال طلبك بنجاح إلى الإدارة.", "success");
    form.reset();
  } catch (error) {
    showResult("❌ فشل الإرسال: " + error.message, "error");
  } finally {
    sendButton.disabled = false;
    sendButton.querySelector("span").textContent = "إرسال طلب التسجيل";
  }
});

function showResult(message, type) {
  result.textContent = message;
  result.className = "result show" + (type ? " " + type : "");
}
