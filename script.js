const nameForm = document.getElementById("nameForm");
const userNameInput = document.getElementById("userName");
const formHint = document.getElementById("formHint");

const resultPanel = document.getElementById("resultPanel");
const personalGreeting = document.getElementById("personalGreeting");
const verseTextEl = document.getElementById("verseText");
const verseRefEl = document.getElementById("verseRef");
const blessingTextEl = document.getElementById("blessingText");

const saveImageBtn = document.getElementById("saveImageBtn");
const drawAnotherBtn = document.getElementById("drawAnotherBtn");
const changeNameBtn = document.getElementById("changeNameBtn");
const saveFeedback = document.getElementById("saveFeedback");

const verses = [
  {
    text: "« Ne pensez plus aux événements passés, et ne considérez plus ce qui est ancien. Voici, je vais faire une chose nouvelle, sur le point d’arriver : ne la connaîtrez-vous pas ? »",
    ref: "Ésaïe 43:18–19 (LSG)",
    blessing:
      "Que cette année 2027 t’ouvre un chapitre entièrement nouveau, plein de paix, de joie et de belles surprises."
  },
  {
    text: "« Car je connais les projets que j’ai formés sur vous, dit l’Éternel, projets de paix et non de malheur, afin de vous donner un avenir et de l’espérance. »",
    ref: "Jérémie 29:11 (LSG)",
    blessing:
      "Que chaque pas que tu feras en 2027 soit guidé par l’espérance, la sérénité et la confiance."
  },
  {
    text: "« L’Éternel te bénira, et il te gardera ; l’Éternel fera luire sa face sur toi, et il t’accordera sa grâce. »",
    ref: "Nombres 6:24–25 (LSG)",
    blessing:
      "Je te souhaite une année entourée de protection, de santé, d’amour et de lumière."
  },
  {
    text: "« C’est ici la journée que l’Éternel a faite : qu’elle soit pour nous un sujet d’allégresse et de joie ! »",
    ref: "Psaume 118:24 (LSG)",
    blessing:
      "Que 2027 te donne mille raisons de sourire, de remercier et de savourer chaque instant."
  },
  {
    text: "« Recommande ton sort à l’Éternel, mets en lui ta confiance, et il agira. »",
    ref: "Psaume 37:5 (LSG)",
    blessing:
      "Que tes projets et tes désirs trouvent leur juste chemin cette année, dans le calme et la foi."
  },
  {
    text: "« Que l’espérance vous remplisse de joie et de paix dans la foi, afin que vous abondiez en espérance. »",
    ref: "Romains 15:13 (LSG)",
    blessing:
      "Que la paix demeure dans ton cœur et dans ton foyer tout au long de cette belle année 2027."
  }
];

let currentName = "";
let lastIndex = -1;
let currentVerse = null;

function formatName(raw) {
  const cleaned = raw.trim().replace(/\s+/g, " ");
  if (!cleaned) return "";
  return cleaned
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function pickRandomVerse() {
  if (verses.length === 1) return verses[0];
  let idx;
  do {
    idx = Math.floor(Math.random() * verses.length);
  } while (idx === lastIndex);
  lastIndex = idx;
  return verses[idx];
}

function showPersonalizedMessage(useMainVerseFirst = false) {
  const chosen = useMainVerseFirst ? verses[0] : pickRandomVerse();
  if (useMainVerseFirst) lastIndex = 0;

  currentVerse = chosen;
  personalGreeting.textContent = `Bonne et heureuse année 2027, ${currentName} !`;
  verseTextEl.textContent = chosen.text;
  verseRefEl.textContent = chosen.ref;
  blessingTextEl.textContent = chosen.blessing;

  saveFeedback.textContent = "";
  nameForm.hidden = true;
  resultPanel.hidden = false;
}

function wrapLines(ctx, text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let current = "";

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function downloadCardAsImage() {
  if (!currentVerse) return;

  const width = 1080;
  const height = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  // Fond dégradé chaleureux
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, "#fffdf9");
  bg.addColorStop(0.6, "#f5e9df");
  bg.addColorStop(1, "#e5d0c0");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Bordure intérieure sobre
  ctx.strokeStyle = "rgba(61, 54, 74, 0.2)";
  ctx.lineWidth = 4;
  ctx.strokeRect(54, 54, width - 108, height - 108);

  // En-tête
  ctx.fillStyle = "#5d5868";
  ctx.font = "700 24px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("1ER JANVIER 2027", width / 2, 165);

  ctx.fillStyle = "#3d364a";
  ctx.font = "600 62px Georgia, serif";
  ctx.fillText("Bonne & Heureuse Année", width / 2, 250);

  ctx.font = "600 48px Georgia, serif";
  ctx.fillText(`${currentName}`, width / 2, 345);

  // Encadré verset
  const boxX = 110;
  const boxY = 420;
  const boxW = width - boxX * 2;
  const boxH = 430;

  ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 28);
  ctx.fill();

  ctx.fillStyle = "#3d364a";
  ctx.fillRect(boxX, boxY + 28, 10, boxH - 56);

  ctx.fillStyle = "#232129";
  ctx.font = "italic 34px Georgia, serif";
  ctx.textAlign = "left";
  const verseLines = wrapLines(ctx, currentVerse.text, boxW - 100);
  let y = boxY + 86;
  for (const line of verseLines) {
    ctx.fillText(line, boxX + 52, y);
    y += 54;
  }

  ctx.fillStyle = "#5d5868";
  ctx.font = "700 26px sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(currentVerse.ref, boxX + boxW - 44, boxY + boxH - 42);

  // Bénédiction
  ctx.fillStyle = "#232129";
  ctx.font = "400 32px sans-serif";
  ctx.textAlign = "center";
  const blessingLines = wrapLines(ctx, currentVerse.blessing, width - 190);
  y = 955;
  for (const line of blessingLines) {
    ctx.fillText(line, width / 2, y);
    y += 48;
  }

  // Signature
  ctx.strokeStyle = "rgba(35, 33, 41, 0.14)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 180, 1130);
  ctx.lineTo(width / 2 + 180, 1130);
  ctx.stroke();

  ctx.fillStyle = "#3d364a";
  ctx.font = "700 34px sans-serif";
  ctx.fillText("Thierry Beugré", width / 2, 1190);

  ctx.fillStyle = "#5d5868";
  ctx.font = "400 26px sans-serif";
  ctx.fillText("Avec toute mon affection", width / 2, 1236);

  // Téléchargement PNG
  const slug = currentName
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const dataUrl = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = `bonne-annee-2027-${slug || "carte"}.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();

  saveFeedback.textContent = "Image téléchargée ! Tu peux la garder ou l'envoyer.";
}

nameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formatted = formatName(userNameInput.value);

  if (!formatted) {
    formHint.textContent = "Merci d’écrire ton prénom pour commencer.";
    userNameInput.focus();
    return;
  }

  formHint.textContent = "";
  currentName = formatted;
  showPersonalizedMessage(true);
});

saveImageBtn.addEventListener("click", downloadCardAsImage);

drawAnotherBtn.addEventListener("click", () => {
  showPersonalizedMessage(false);
});

changeNameBtn.addEventListener("click", () => {
  resultPanel.hidden = true;
  nameForm.hidden = false;
  saveFeedback.textContent = "";
  userNameInput.focus();
});
