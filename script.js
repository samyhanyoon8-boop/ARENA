let players = [];
let rotation = 0;
let spinning = false;

// ألوان مختلفة لكل لاعب - بدون أزرق
const wheelColors = [
  "#e53935",
  "#ff8f00",
  "#8e24aa",
  "#43a047",
  "#f4511e",
  "#d81b60",
  "#6d4c41",
  "#00897b",
  "#c0ca33",
  "#5e35b1"
];


// إضافة لاعب
function addPlayer() {

  const input = document.getElementById("playerName");
  const name = input.value.trim();

  if (name === "") {
    alert("اكتب اسم اللاعب أولاً!");
    return;
  }

  if (players.includes(name)) {
    alert("اللاعب ده موجود بالفعل!");
    return;
  }

  players.push(name);

  input.value = "";

  displayPlayers();
  updateWheel();
}


// عرض اللاعبين
function displayPlayers() {

  const container = document.getElementById("players");

  container.innerHTML = "";

  players.forEach((player, index) => {

    const div = document.createElement("div");

    div.className = "player";

    div.innerHTML = `
      <span>${index + 1} - ${player}</span>

      <button
        class="delete-btn"
        onclick="removePlayer(${index})">
        🗑️
      </button>
    `;

    container.appendChild(div);

  });

}


// حذف لاعب
function removePlayer(index) {

  if (spinning) {
    alert("استنى لحد ما الروليت تخلص!");
    return;
  }

  const removedPlayer = players[index];

  players.splice(index, 1);

  displayPlayers();

  updateWheel();

}


// تحديث العجلة
function updateWheel() {

  const wheel = document.getElementById("wheel");

  wheel.innerHTML = `
    <div class="center">AX</div>
  `;

  if (players.length === 0) {

    wheel.style.background = "#111";

    return;
  }


  const segment = 360 / players.length;

  const colors = [];


  players.forEach((player, index) => {

    const start = index * segment;
    const end = (index + 1) * segment;

    const color =
      wheelColors[index % wheelColors.length];

    colors.push(
      `${color} ${start}deg ${end}deg`
    );


    const name = document.createElement("div");

    name.className = "wheel-name";

    name.innerText = player;


    const middle =
      start + segment / 2;


    name.style.transform = `
      rotate(${middle}deg)
      translateY(-105px)
      rotate(-${middle}deg)
    `;


    if (players.length > 8) {
      name.style.fontSize = "11px";
    }

    if (players.length > 12) {
      name.style.fontSize = "9px";
    }


    wheel.appendChild(name);

  });


  wheel.style.background =
    `conic-gradient(${colors.join(",")})`;

}


// تشغيل الروليت
function spin() {

  if (spinning) return;


  if (players.length < 2) {

    alert("لازم تضيف لاعبين على الأقل!");

    return;
  }


  spinning = true;


  const winnerIndex =
    Math.floor(Math.random() * players.length);


  const segment =
    360 / players.length;


  const target =
    360 * 6 +
    (360 -
      winnerIndex * segment -
      segment / 2);


  rotation += target;


  const wheel =
    document.getElementById("wheel");


  wheel.style.transform =
    `rotate(${rotation}deg)`;


  setTimeout(() => {

    const winner =
      players[winnerIndex];

    showWinner(winner);

    spinning = false;

  }, 5000);

}


// رسالة الفوز
function showWinner(winner) {

  document.getElementById("winnerText").innerHTML =
    `
    🎉 <strong>${winner}</strong>
    <br>
    مبروك! ربحت 200 كوين 🪙
    `;


  document
    .getElementById("popup")
    .classList
    .add("show");

}


// إغلاق رسالة الفوز
function closePopup() {

  document
    .getElementById("popup")
    .classList
    .remove("show");

}
