let players = [];
let currentTurn = 0;

// sounds
const sounds = {
  play: new Audio("sounds/play.mp3"),
  win: new Audio("sounds/win.mp3"),
  loss: new Audio("sounds/loss.mp3"),
  drop: new Audio("sounds/drop.mp3")
};

function rand() {
  return Math.floor(Math.random() * 99) + 1;
}

function startGame() {
  players = [];
  currentTurn = 0;
  document.getElementById("sysNum").innerText = "?";

  let count = Number(document.getElementById("playerCount").value);

  for (let i = 1; i <= count; i++) {
    let a = rand(), b = rand();
    if (a > b) [a, b] = [b, a];

    players.push({
      name: "Player " + i,
      n1: a,
      n2: b,
      coins: 1000,
      status: "ACTIVE"  // only the starting status
    });
  }

  drawTable();
}

function play(i) {
  if (i !== currentTurn) return; // only current player can play

  let p = players[i];
  sounds.play.play();

  let sys = rand();
  document.getElementById("sysNum").innerText = sys;

  if (sys >= p.n1 && sys <= p.n2) {
    p.status = "WIN";
    p.coins += 200;
    sounds.win.play();
  } else {
    p.status = "LOSS";
    p.coins -= 100;
    sounds.loss.play();
  }

  if (p.coins <= 0) p.status = "DROP";

  nextTurn();
}

function drop(i) {
  if (i !== currentTurn) return;

  players[i].status = "DROP";
  sounds.drop.play();
  nextTurn();
}

function nextTurn() {
  // find next ACTIVE or LOSS player
  let found = false;
  for (let j = 1; j <= players.length; j++) {
    let idx = (currentTurn + j) % players.length;
    if (players[idx].status === "ACTIVE" || players[idx].status === "LOSS") {
      currentTurn = idx;
      found = true;
      break;
    }
  }

  if (!found) {
    alert("🎉 Game Over 🎉");
    drawTable();
    return;
  }

  // Set current player ACTIVE if they were LOSS
  if (players[currentTurn].status === "LOSS") {
    players[currentTurn].status = "ACTIVE";
  }

  drawTable();
}

function drawTable() {
  const container = document.getElementById("gameTable");
  container.innerHTML = "";

  players.forEach((p, i) => {
    const div = document.createElement("div");
    div.className = "player-card " + p.status.toLowerCase();

    if (i === currentTurn && p.status === "ACTIVE") div.classList.add("active");

    div.innerHTML = `
      <div class="player-name">
        <input value="${p.name}" onchange="players[${i}].name=this.value">
      </div>
      <div class="cards">
        <div class="card-circle">${p.n1}</div>
        <div class="card-circle">${p.n2}</div>
      </div>
      <div>Coins: ${p.coins}</div>
      <div>Status: ${p.status}</div>
      <div class="actions">
        ${i === currentTurn && p.status === "ACTIVE" ? `
          <button onclick="play(${i})">Play</button>
          <button onclick="drop(${i})">Drop</button>
        ` : ""}
      </div>
    `;
    container.appendChild(div);
  });
}