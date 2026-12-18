
const GOOGLE_SCRIPT_URL =
"https://script.google.com/macros/s/AKfycbwUDGtj5k2JkhuQgtvU-A21hftHqCLUMarVlmboyj7aQ8lQaaY23-jg4oR2wQ1zWW3c/exec";

const cards = document.querySelectorAll(".game-card");
const selectedGame = document.getElementById("selectedGame");
const form = document.getElementById("registrationForm");
const statusMessage = document.getElementById("statusMessage");
const submitBtn = document.getElementById("submitBtn");

cards.forEach(card => {
  card.addEventListener("click", () => {
    cards.forEach(item => item.classList.remove("selected"));
    card.classList.add("selected");
    selectedGame.value = card.dataset.game;
  });
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const playerName =
    document.getElementById("playerName").value.trim();

  const playerId =
    document.getElementById("playerId").value.trim();

  if (!playerName || !playerId) {
    statusMessage.textContent = "اكتب الاسم والـ ID أولاً";
    statusMessage.style.color = "#ff263d";
    return;
  }

  const data = {
    game: selectedGame.value,
    playerName: playerName,
    playerId: playerId,
    submittedAt: new Date().toLocaleString("ar-EG")
  };

  submitBtn.disabled = true;
  submitBtn.textContent = "جاري الإرسال...";

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(data)
    });

    statusMessage.textContent =
      "تم إرسال طلبك، انتظر تأكيد المنظم";

    statusMessage.style.color = "#38df85";

    form.reset();

    selectedGame.value = "PUBG MOBILE";

    cards.forEach(card => {
      card.classList.toggle(
        "selected",
        card.dataset.game === "PUBG MOBILE"
      );
    });

  } catch (error) {
    statusMessage.textContent =
      "حصل خطأ، حاول مرة أخرى";

    statusMessage.style.color = "#ff263d";

    console.error(error);

  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "إرسال طلب التسجيل";
  }
});
