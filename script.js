const scenes = [...document.querySelectorAll(".scene")];
const sceneCount = document.querySelector("#sceneCount");
const sceneDots = document.querySelector("#sceneDots");
const backButton = document.querySelector("#backButton");
const transitionVeil = document.querySelector("#transitionVeil");
const photoDialog = document.querySelector("#loveLetterDialog");
const photoLetterCopy = document.querySelector("#photoLetterCopy");
const photoLetterTitle = document.querySelector("#photoLetterTitle");
const finalLetterText = document.querySelector("#finalLetterText");
const finalTypingCursor = document.querySelector("#finalTypingCursor");
const finalEnvelope = document.querySelector("#finalEnvelope");
const photoLetters = [
  "Tum meri zindagi ka woh khoobsurat hissa ho jiske aane se har aam din khaas lagne lagta hai. Tumhari mojoodgi mere dil ko sukoon aur meri duniya ko roshni deti hai. Main khushnaseeb hoon ke tum meri zindagi mein ho. ❤️",
  "Tumhari muskurahat meri pasandeeda cheezon mein se ek hai. Jab tum hansti ho to meri saari thakan jaise door ho jaati hai. Tumhara saath aur tumhari baatein meri zindagi ko khushiyon se bhar deti hain. Hamesha yunhi muskurati rehna. ❤️",
  "Mere dil mein tumhare liye jo ehsaas hain woh sachche aur bohat gehre hain. Main tumhari fikr karta hoon, tumhari baat sunna chahta hoon aur har haal mein tumhara saath dena chahta hoon. Tumhara maqam mere dil mein bohat khaas hai. ❤️",
  "Salgirah mubarak, meri jaan. Meri dua hai ke Allah tumhari zindagi ko sehat, sukoon, khushi aur kamyabi se bhar de. Tumhare har nek khwab poore hon aur tumhara mustaqbil tumhari muskurahat ki tarah roshan ho. Ameen. ❤️"
];
const finalMessage = "Meri jaan, tum meri zindagi mein bohat ahmiyat rakhti ho. Tumhare saath se meri duniya mein woh khushi aati hai jise lafzon mein poori tarah bayan karna mushkil hai. Tumhari mojoodgi mere har din ko behtar aur mere dil ko pur-sukoon banati hai.\n\nTumhari salgirah par meri dil se dua hai ke Allah tumhein hamesha khush, sehatmand aur mehfooz rakhe. Tumhare har khwab ko khoobsurat haqeeqat banaye, tumhein har qadam par kamyabi de aur tumhara mustaqbil mohabbat, sukoon aur roshni se bhar de. Tum hamesha isi tarah mere dil ke sab se khaas hisse mein rahogi.\n\nBas hamesha khush rehna, meri jaan. ❤️";
let activeScene = 0;
let finalTypingTimer;
let activePhoto = 0;
let audioContext;
let musicNodes = [];

function makeSceneDots() {
  scenes.forEach((scene, index) => {
    const dot = document.createElement("button");
    dot.className = "scene-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to scene ${index + 1}`);
    dot.addEventListener("click", () => goToScene(index));
    sceneDots.append(dot);
  });
}

function updateNavigation() {
  sceneCount.innerHTML = `${String(activeScene + 1).padStart(2, "0")} <i>/</i> ${String(scenes.length).padStart(2, "0")}`;
  backButton.disabled = activeScene === 0;
  [...sceneDots.children].forEach((dot, index) => {
    dot.classList.toggle("is-active", index === activeScene);
    if (index === activeScene) dot.setAttribute("aria-current", "step");
    else dot.removeAttribute("aria-current");
  });
}

function goToScene(index) {
  if (index < 0 || index >= scenes.length || index === activeScene) return;
  transitionVeil.classList.add("is-visible");
  window.setTimeout(() => {
    scenes[activeScene].classList.remove("is-active");
    scenes[activeScene].setAttribute("aria-hidden", "true");
    scenes[activeScene].inert = true;
    activeScene = index;
    document.body.classList.toggle("is-final-scene", activeScene === 5);
    scenes[activeScene].classList.add("is-active");
    scenes[activeScene].removeAttribute("aria-hidden");
    scenes[activeScene].inert = false;
    updateNavigation();
    if (activeScene === 2) createConfetti();
    if (activeScene === 5) startFinalLetter();
    window.scrollTo({ top: 0, behavior: "instant" });
    window.setTimeout(() => transitionVeil.classList.remove("is-visible"), 120);
  }, 310);
}

function startFinalLetter() {
  if (finalLetterText.textContent.length === finalMessage.length || finalTypingTimer) return;
  finalEnvelope.classList.add("is-open");
  let position = finalLetterText.textContent.length;
  const typeNext = () => {
    if (position < finalMessage.length) {
      finalLetterText.textContent += finalMessage.charAt(position);
      position += 1;
      finalTypingTimer = window.setTimeout(typeNext, finalMessage.charAt(position - 1) === "." ? 210 : 23);
      return;
    }
    finalTypingTimer = undefined;
    finalTypingCursor.classList.add("is-done");
  };
  typeNext();
}

function openPhotoLetter(index) {
  activePhoto = index;
  photoLetterTitle.textContent = ["Meri khaas ladki...", "Tumhari muskurahat...", "Mere dil ki baat...", "Meri dua tumhare liye..."][index];
  photoLetterCopy.textContent = photoLetters[index];
  const nextButton = document.querySelector("#nextPhotoLetter");
  nextButton.querySelector("span:first-child").textContent = index === photoLetters.length - 1 ? "Gallery mein wapas" : "Agla khat";
  nextButton.setAttribute("aria-label", index === photoLetters.length - 1 ? "Gallery mein wapas" : "Agla khat kholo");
  photoDialog.showModal();
}

function createAtmosphere() {
  const starField = document.querySelector("#starField");
  const floatField = document.querySelector("#floatField");
  for (let index = 0; index < 70; index += 1) {
    const star = document.createElement("span");
    star.className = "star";
    star.textContent = Math.random() > 0.8 ? "✦" : "·";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty("--size", `${Math.random() * 9 + 3}px`);
    star.style.setProperty("--duration", `${Math.random() * 4 + 2}s`);
    star.style.setProperty("--delay", `${Math.random() * 5}s`);
    starField.append(star);
  }
  for (let index = 0; index < 12; index += 1) {
    const heart = document.createElement("span");
    heart.className = Math.random() > 0.55 ? "floating-heart" : "petal";
    if (heart.classList.contains("floating-heart")) heart.textContent = "♥";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.setProperty("--size", `${Math.random() * 13 + 8}px`);
    heart.style.setProperty("--duration", `${Math.random() * 16 + 17}s`);
    heart.style.setProperty("--delay", `${Math.random() * -32}s`);
    heart.style.setProperty("--drift", `${Math.random() * 150 - 75}px`);
    floatField.append(heart);
  }
  for (let index = 0; index < 3; index += 1) {
    const rose = document.createElement("span");
    rose.className = "floating-rose";
    rose.textContent = "🌹";
    rose.style.left = `${18 + index * 31}%`;
    rose.style.setProperty("--size", `${Math.random() * 10 + 22}px`);
    rose.style.setProperty("--duration", `${Math.random() * 9 + 25}s`);
    rose.style.setProperty("--delay", `${Math.random() * -30}s`);
    rose.style.setProperty("--drift", `${Math.random() * 90 - 45}px`);
    floatField.append(rose);
  }
}

function createConfetti() {
  const confetti = document.querySelector("#confetti");
  if (confetti.childElementCount) return;
  const colors = ["#efb1c2", "#e4c5a1", "#cf8da6", "#fff0d4", "#b67b95"];
  for (let index = 0; index < 48; index += 1) {
    const piece = document.createElement("i");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.setProperty("--w", `${Math.random() * 5 + 3}px`);
    piece.style.setProperty("--h", `${Math.random() * 9 + 5}px`);
    piece.style.setProperty("--color", colors[index % colors.length]);
    piece.style.setProperty("--duration", `${Math.random() * 4 + 5}s`);
    piece.style.setProperty("--delay", `${Math.random() * -7}s`);
    piece.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
    confetti.append(piece);
  }
}

function playTone(frequency, start, duration, volume) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.6);
  gain.gain.setValueAtTime(volume, start + duration - 1);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start(start);
  oscillator.stop(start + duration);
  musicNodes.push(oscillator);
  oscillator.onended = () => { musicNodes = musicNodes.filter((node) => node !== oscillator); };
}

function scheduleMusic() {
  if (audioContext?.state !== "running") return;
  const now = audioContext.currentTime;
  const notes = [261.63, 329.63, 392, 329.63, 293.66, 349.23, 440, 349.23];
  notes.forEach((note, index) => playTone(note, now + index * 1.25, 2.1, 0.018));
  window.setTimeout(scheduleMusic, 10000);
}

async function toggleMusic() {
  const button = document.querySelector("#musicToggle");
  const label = button.querySelector(".music-toggle__label");
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      label.textContent = "Music unavailable";
      return;
    }
    audioContext = new AudioContextClass();
  }
  if (audioContext.state === "suspended") await audioContext.resume();
  const playing = button.getAttribute("aria-pressed") === "true";
  if (playing) {
    await audioContext.suspend();
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", "Play background music");
    label.textContent = "Music off";
    return;
  }
  button.setAttribute("aria-pressed", "true");
  button.setAttribute("aria-label", "Pause background music");
  label.textContent = "Music on";
  scheduleMusic();
}

document.querySelectorAll("[data-next]").forEach((button) => {
  button.addEventListener("click", () => goToScene(activeScene + 1));
});
document.querySelectorAll("[data-photo]").forEach((photo) => {
  photo.addEventListener("click", () => openPhotoLetter(Number(photo.dataset.photo)));
});
document.querySelector("#closePhotoLetter").addEventListener("click", () => photoDialog.close());
document.querySelector("#nextPhotoLetter").addEventListener("click", () => {
  if (activePhoto === photoLetters.length - 1) {
    photoDialog.close();
    return;
  }
  openPhotoLetter(activePhoto + 1);
});
photoDialog.addEventListener("click", (event) => {
  if (event.target === photoDialog) photoDialog.close();
});
backButton.addEventListener("click", () => goToScene(activeScene - 1));
document.querySelector("#musicToggle").addEventListener("click", toggleMusic);
document.querySelector("#restart").addEventListener("click", () => {
  finalLetterText.textContent = "";
  finalTypingCursor.classList.remove("is-done");
  finalEnvelope.classList.remove("is-open");
  finalTypingTimer = undefined;
  goToScene(0);
});

makeSceneDots();
createAtmosphere();
updateNavigation();
