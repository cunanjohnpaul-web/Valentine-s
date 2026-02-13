const envelope = document.getElementById("envelope");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const loveScreen = document.getElementById("loveScreen");

let opened = false;

// Open envelope once
envelope.addEventListener("click", function () {
    if (!opened) {
        envelope.classList.add("open");
        opened = true;
    }
});

// Playful NO - Constrained to the letter's dimensions
noBtn.addEventListener("mouseover", function () {
    if (!opened) return; // Don't move if envelope is closed

    // Calculate bounds so the button stays inside the white paper
    // The letter is roughly 300px wide and 180px tall
    const maxX = 180; 
    const maxY = 100;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
});

// YES clicked
yesBtn.addEventListener("click", function (e) {
    // stopPropagation prevents the envelope click event from firing again
    e.stopPropagation();
    
    if (!opened) return;

    // Hide the envelope and show the final screen
    envelope.style.display = "none";
    loveScreen.style.display = "block";
    
    // Change background to match the "Success" vibe
    document.body.style.background = "#ff4b5c";
    
    createHearts();
});

// Floating hearts logic
function createHearts() {
    for (let i = 0; i < 50; i++) {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "❤";
        
        // Random horizontal position
        heart.style.left = Math.random() * 100 + "vw";
        // Start from bottom
        heart.style.top = "100vh";
        // Random size
        heart.style.fontSize = (Math.random() * 30 + 15) + "px";
        // Random duration for natural look
        heart.style.animationDuration = (Math.random() * 2 + 3) + "s";
        
        document.body.appendChild(heart);

        // Clean up memory
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
}