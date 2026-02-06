let noCount = 0;
const maxNoClicks = 6;

// Phrases that change as they click "No"
const phrases = [
  "Will you be my Valentine?",
  "Are you sure? 🥺",
  "Really sure?? 💔",
  "Just seh you noh love me! X_X ",
  "Last chance! 😤",
  "Gyal, You the hurt mih heart noh... 😭",
  "Okay, ight. You have no choice now, please love me. 🥲",
];

/**
 * Handles the "Yes" or "Of Course" success state
 */
function showSuccess() {
  const container = document.querySelector(".container");
  const leftHeart = document.getElementById("leftHeart");
  const rightHeart = document.getElementById("rightHeart");

  // Update the UI with celebration content
  container.innerHTML = `
        <h1 class="celebration">🙌 Yay! ❤️</h1>
        <p style="font-size: 1.5rem; color: #590d22;">I know I neva delusional, I know you love me! 😘</p>
        <div style="font-size: 3rem; margin-top: 20px;">🌹✨💖✨🌹</div>
    `;

  // Reset and enlarge the heart
  leftHeart.style.transition =
    "transform 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
  rightHeart.style.transition =
    "transform 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
  leftHeart.style.transform = `translateX(0) rotate(0) scale(1.5)`;
  rightHeart.style.transform = `translateX(0) rotate(0) scale(1.5)`;

  // Change background to a warmer pink
  document.body.style.backgroundColor = "#ffccd5";
  document.body.style.transition = "background-color 1s ease";
}

/**
 * Global click listener for event delegation
 */
document.addEventListener("click", (e) => {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const leftHeart = document.getElementById("leftHeart");
  const rightHeart = document.getElementById("rightHeart");
  const question = document.getElementById("question");
  const container = document.querySelector(".container");

  // --- CASE 1: YES or OF COURSE ---
  if (e.target.id === "yesBtn" || e.target.id === "ofCourseBtn") {
    showSuccess();
  }

  // --- CASE 2: NO ---
  if (e.target.id === "noBtn") {
    noCount++;

    // 1. Shake the container for feedback
    container.classList.remove("shake");
    void container.offsetWidth; // Trigger reflow to restart animation
    container.classList.add("shake");

    // 2. Update the Question Text
    const phraseIndex = Math.min(noCount, phrases.length - 1);
    question.innerHTML = phrases[phraseIndex];

    // 3. Update the NO Button Text (Only until max clicks)
    if (noCount < maxNoClicks) {
      e.target.innerHTML = "I said NO!";
    }

    // 4. Grow the Yes Button
    if (yesBtn) {
      let currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
      yesBtn.style.fontSize = currentSize + 15 + "px";
      yesBtn.style.padding = currentSize / 2 + "px " + currentSize + "px";
    }

    // 5. Break the heart background
    let offset = noCount * 25;
    let rotation = noCount * 10;
    leftHeart.style.transform = `translateX(-${offset}px) rotate(-${rotation}deg)`;
    rightHeart.style.transform = `translateX(${offset}px) rotate(${rotation}deg)`;

    // 6. Teleport the No Button
    const padding = 60;
    const maxX = window.innerWidth - e.target.offsetWidth - padding;
    const maxY = window.innerHeight - e.target.offsetHeight - padding;

    const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
    const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

    e.target.style.position = "fixed";
    e.target.style.left = randomX + "px";
    e.target.style.top = randomY + "px";

    // 7. FINAL PHASE: Replace No with "Of Course"
    if (noCount >= maxNoClicks) {
      e.target.innerHTML = "Of Course";
      e.target.id = "ofCourseBtn"; // Change ID so it hits the "Success" logic next click
      e.target.style.position = "static";
      e.target.style.backgroundColor = "#ff4d6d";
      e.target.style.fontSize = "1.2rem";
      e.target.style.padding = "12px 28px";

      // Put the heart back together
      leftHeart.style.transform = `translateX(0) rotate(0)`;
      rightHeart.style.transform = `translateX(0) rotate(0)`;
    }
  }
});
