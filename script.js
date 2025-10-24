const button = document.getElementById("wishButton");
const message = document.getElementById("wishMessage");
const heartsContainer = document.getElementById("hearts");

// Button click to show message
button.addEventListener("click", () => {
  message.classList.toggle("show");
  message.classList.toggle("hidden");
  createHearts(30); // Create hearts animation when button clicked
});

// Function to create floating hearts
function createHearts(count) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 3 + Math.random() * 3 + "s";
    heartsContainer.appendChild(heart);

    // Remove hearts after animation
    setTimeout(() => {
      heart.remove();
    }, 6000);
  }
}
