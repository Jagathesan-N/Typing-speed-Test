let easyTexts = [
"Typing practice helps develop accuracy and confidence over time when done slowly and consistently every day.",
"Focus on correct finger placement and maintain relaxed posture to type comfortably and efficiently.",
"Do not rush while typing; steady improvement will naturally happen with patience and practice.",
"Accuracy is more important than speed when learning typing, so type with calmness and rhythm.",
"Stay relaxed while typing and allow your fingers to learn movements through repetition every day."
];

let mediumTexts = [
"Typing effectively requires maintaining a relaxed posture and steady rhythm. Your fingers learn through repeated movements that build muscle memory. Avoid rushing, as speed naturally develops when accuracy is prioritized. Practice consistently to see gradual improvement.",
"Developing strong typing skills takes time and patience. Focus on maintaining correct hand position, steady breathing, and controlled key presses. Accuracy is the foundation of speed, so remain calm and focused during long practice sessions.",
"The best typists maintain a balance between mind and hand coordination. Typing is not about hitting keys quickly but about flowing smoothly over the keyboard. Allow your hands to learn patterns gradually and increase speed only when accuracy is strong.",
"Typing fluency grows from consistent training. Your fingers adapt to key positions as your brain forms lasting memory patterns. Concentrate on maintaining precision, controlled motion, and relaxed movement for best performance.",
"Posture and finger awareness play an important role in typing speed. Working slowly at first strengthens your technique. Over time, your hands will move more quickly and accurately across the keyboard with minimal effort."
];

let hardTexts = [
"True typing mastery demands control, awareness, and discipline. You must maintain relaxed shoulders, steady breathing, and smooth finger motion. Never force speed; instead, allow speed to emerge naturally from precise, controlled, and consistent movement. When mistakes occur, slow down and regain rhythm rather than reacting with frustration. Muscle memory develops through repetition and calm focus. With continued practice, your typing will become fluid, efficient, and effortless.",
"Advanced typing skill is built on the foundation of precise technique and mindful repetition. Every keystroke reinforces neural pathways that allow your hands to move automatically without conscious effort. Remain patient while building this muscle memory, and do not chase speed prematurely. Focus on typing accurately first. Over time, your fingers will glide across the keys smoothly, allowing speed to emerge naturally without strain or hesitation.",
"Typing at a high level requires awareness of your entire body, not just your hands. Maintain proper wrist alignment, relaxed posture, and smooth motion to prevent fatigue. The key to mastering typing is consistency, patience, and mental calmness. Avoid unnecessary finger movement and allow rhythm to guide your pace. With practice, typing becomes a nearly automatic skill that feels natural and efficient."
];

let selectedTexts = mediumTexts;
let currentText = "";
let timer = 60;
let interval = null;
let scoreHistory = JSON.parse(localStorage.getItem("scores")) || [];

const textDisplay = document.getElementById("textDisplay");
const inputArea = document.getElementById("inputArea");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const scoreBox = document.getElementById("scoreHistory");

function updateScoreBox() {
    if (scoreHistory.length === 0) scoreBox.textContent = "Previous Scores: None";
    else scoreBox.textContent = "Previous Scores: " + scoreHistory.join("  ");
}

function loadText() {
    currentText = selectedTexts[Math.floor(Math.random() * selectedTexts.length)];
    textDisplay.innerHTML = currentText.split("").map(c => `<span>${c}</span>`).join("");
    inputArea.value = "";
    updateScoreBox();
}

function startTimer() {
    clearInterval(interval);
    timer = 60;
    timeEl.textContent = timer;
    interval = setInterval(() => {
        timer--;
        timeEl.textContent = timer;
        if (timer <= 0) {
            clearInterval(interval);
            endTest();
        }
    }, 1000);
}

function endTest() {
    inputArea.disabled = true;
    let wpm = wpmEl.textContent;
    let accuracy = accuracyEl.textContent;

    scoreHistory.unshift(wpm);
    if (scoreHistory.length > 5) scoreHistory.pop();
    localStorage.setItem("scores", JSON.stringify(scoreHistory));
    updateScoreBox();

    document.getElementById("finalWPM").textContent = "WPM: " + wpm;
    document.getElementById("finalAccuracy").textContent = "Accuracy: " + accuracy + "%";
    document.getElementById("summaryModal").style.display = "flex";
}

function closeSummary() {
    document.getElementById("summaryModal").style.display = "none";
    inputArea.disabled = false;
}

inputArea.addEventListener("input", () => {
    const chars = textDisplay.querySelectorAll("span");
    const typed = inputArea.value.split("");

    let correct = 0;
    chars.forEach((char, i) => {
        if (!typed[i]) char.classList.remove("correct", "incorrect");
        else if (typed[i] === char.textContent) { char.classList.add("correct"); char.classList.remove("incorrect"); correct++; }
        else { char.classList.add("incorrect"); char.classList.remove("correct"); }
    });

    wpmEl.textContent = Math.round((correct / 5) / ((60 - timer) / 60)) || 0;
    accuracyEl.textContent = Math.round((correct / typed.length) * 100) || 0;
});

document.getElementById("startBtn").onclick = () => { startTimer(); loadText(); };
document.getElementById("resetBtn").onclick = loadText;
document.getElementById("randomBtn").onclick = loadText;
document.getElementById("easyBtn").onclick = () => { selectedTexts = easyTexts; setActive(event.target); loadText(); };
document.getElementById("mediumBtn").onclick = () => { selectedTexts = mediumTexts; setActive(event.target); loadText(); };
document.getElementById("hardBtn").onclick = () => { selectedTexts = hardTexts; setActive(event.target); loadText(); };

function setActive(btn) {
    document.querySelectorAll(".difficulty button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
}

loadText();
updateScoreBox();