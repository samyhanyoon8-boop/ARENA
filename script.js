const BOT_TOKEN = "9254939772:AAHXYHNI9vV-0A9ZKnZZu97xJDmGdW8OI2Y";
const CHAT_ID = "8939473750";

let selectedGame = "PUBG Mobile";

document.querySelectorAll(".game-card").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".game-card").forEach(b =>
      b.classList.remove("selected")
    );

    btn.classList.add("selected");
    selectedGame = btn.dataset.game;
  });
});

document.getElementById("registrationForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("playerName").value.trim();
  const id = document.getElementById("playerId").value.trim();
  const tournament = document.getElementById("tournament").value;
  const result = document.getElementById("result");

  if (!name || !id || !tournament) {
    result.textContent = "من فضلك أكمل البيانات";
    result.className = "result show error";
    return;
  }

  const message =
`🏆 طلب تسجيل بطولة جديد

🎮 اللعبة: ${selectedGame}
👤 اللاعب: ${name}
🆔 ID: ${id}
🏅 البطولة: ${tournament}`;

  result.textContent = "جاري إرسال طلب التسجيل...";
  result.className = "result show";

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message
        })
      }
    );

    const data = await response.json();

    if (!data.ok) throw new Error(data.description);

    result.textContent = "✅ تم إرسال طلب التسجيل بنجاح!";
    result.className = "result show success";
    e.target.reset();

  } catch (error) {
    result.textContent = "❌ فشل الإرسال: " + error.message;
    result.className = "result show error";
  }
});
