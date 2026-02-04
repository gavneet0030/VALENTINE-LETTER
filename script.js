const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const letterWindow = document.querySelector(".letter-window");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".yes-btn");

let yesScale = 1;
let attemptCount = 0;

// 1. Open Envelope
envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";
    setTimeout(() => {
        letterWindow.classList.add("open");
    }, 50);
});

// 2. NO Button Bouncing + YES Button Growth
noBtn.addEventListener("mouseover", () => {
    attemptCount++;

    // Move NO button
    if (attemptCount <= 7) {
        const x = (Math.random() - 0.5) * 400;
        const y = (Math.random() - 0.5) * 400;
        noBtn.style.transform = `translate(${x}px, ${y}px)`;
    } else {
        // Hide after 7 attempts
        noBtn.style.opacity = "0";
        noBtn.style.pointerEvents = "none";
    }

    // Simultaneously grow YES button
    yesScale += 1.2; 
    yesBtn.style.transform = `scale(${yesScale})`;
    
    // Covering the screen
    if (yesScale > 5) yesBtn.style.zIndex = "2000";
});

// 3. Success Screen Logic
yesBtn.addEventListener("click", () => {
    document.getElementById("letter-title").style.display = "none";
    document.getElementById("letter-cat").style.display = "none";
    document.getElementById("letter-buttons").style.display = "none";
    
    document.getElementById("final-screen").style.display = "block";
    letterWindow.style.transform = "scale(1) translateX(0)"; // Center back for final view
});