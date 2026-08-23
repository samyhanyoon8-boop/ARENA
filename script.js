let players = [];

let rotation = 0;

let spinning = false;


/* ألوان مختلفة لكل خانة */

const wheelColors = [
  "#e63946",
  "#f4a261",
  "#2a9d8f",
  "#9b5de5",
  "#f72585",
  "#7209b7",
  "#fb8500",
  "#06d6a0",
  "#ef476f",
  "#8338ec",
  "#ff006e",
  "#118ab2"
];


function addPlayer() {

  const input =
    document.getElementById("playerName");

  const name =
    input.value.trim();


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


/* عرض اللاعبين تحت الروليت */

function displayPlayers() {

  const container =
    document.getElementById("players");


  container.innerHTML = "";


  players.forEach((player, index) => {

    const div =
      document.createElement("div");


    div.className =
      "player";


    div.innerHTML =
      `${index + 1} - ${player}`;


    container.appendChild(div);

  });

}


/* رسم الروليت */

function updateWheel() {

  const wheel =
    document.getElementById("wheel");


  wheel.innerHTML =
    '<div class="center">AX</div>';


  if (players.length === 0) {

    return;

  }


  const angle =
    360 / players.length;


  const colors = [];


  players.forEach((player, index) => {

    const start =
      index * angle;

    const end =
      (index + 1) * angle;


    const color =
      wheelColors[
        index % wheelColors.length
      ];


    colors.push(
      `${color} ${start}deg ${end}deg`
    );


    const item =
      document.createElement("div");


    item.className =
      "wheel-name";


    item.innerText =
      player;


    const middle =
      start + angle / 2;


    item.style.transform =
      `
      rotate(${middle}deg)
      translateY(-105px)
      rotate(-${middle}deg)
      `;


    if (players.length > 8) {

      item.style.fontSize =
        "11px";

    }


    if (players.length > 12) {

      item.style.fontSize =
        "9px";

    }


    wheel.appendChild(item);

  });


  wheel.style.background =
    `conic-gradient(${colors.join(",")})`;

}


/* تشغيل الروليت */

function spin() {

  if (spinning) {

    return;

  }


  if (players.length < 2) {

    alert(
      "لازم تضيف لاعبين على الأقل!"
    );

    return;

  }


  spinning = true;


  const winnerIndex =
    Math.floor(
      Math.random() * players.length
    );


  const segment =
    360 / players.length;


  const target =
    360 * 6 +
    (
      360 -
      winnerIndex * segment -
      segment / 2
    );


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


/* رسالة الفائز */

function showWinner(winner) {

  const winnerText =
    document.getElementById(
      "winnerText"
    );


  winnerText.innerHTML =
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


/* إغلاق الرسالة */

function closePopup() {

  document
    .getElementById("popup")
    .classList
    .remove("show");

}