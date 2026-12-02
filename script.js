// ======================================================
// A SPECIAL BIRTHDAY SURPRISE
// ======================================================

// --------------------
// GET HTML ELEMENTS
// --------------------

const countdownScreen = document.getElementById("countdownScreen");
const mysteryScreen = document.getElementById("mysteryScreen");
const cakeScreen = document.getElementById("cakeScreen");
const celebrationScreen = document.getElementById("celebrationScreen");
const cardScreen = document.getElementById("cardScreen");
const finalScreen = document.getElementById("finalScreen");

const countdownNumber = document.getElementById("countdownNumber");

const unlockBtn = document.getElementById("unlockBtn");
const lightCandleBtn = document.getElementById("lightCandleBtn");
const cakeNextBtn = document.getElementById("cakeNextBtn");

const greetingCard = document.getElementById("greetingCard");
const openCardBtn = document.getElementById("openCardBtn");

const birthdayMusic = document.getElementById("birthdayMusic");


// ======================================================
// SCREEN CONTROL
// ======================================================

function showScreen(screen) {

    document.querySelectorAll(".screen").forEach(section => {
        section.classList.remove("active");
    });

    if (screen) {
        screen.classList.add("active");
    }
}


// ======================================================
// COUNTDOWN
// ======================================================

let count = 3;

function runCountdown() {

    countdownNumber.textContent = count;

    countdownNumber.style.animation = "none";

    void countdownNumber.offsetWidth;

    countdownNumber.style.animation =
        "countdownPulse 1s ease-in-out";

    if (count > 1) {

        count--;

        setTimeout(runCountdown, 1000);

    } else {

        setTimeout(() => {

            showScreen(mysteryScreen);

        }, 1000);
    }
}


// ======================================================
// UNLOCK SURPRISE
// ======================================================

if (unlockBtn) {

    unlockBtn.addEventListener("click", () => {

        showScreen(cakeScreen);

    });

}


// ======================================================
// LIGHT CANDLE
// ======================================================

if (lightCandleBtn) {

    lightCandleBtn.addEventListener("click", () => {

        // Prevent clicking multiple times
        lightCandleBtn.disabled = true;

        // Add candle flame
        const candle = document.querySelector(".candle");

        if (candle) {
            candle.classList.add("lit");
        }

        // Start birthday music
        if (birthdayMusic) {

            birthdayMusic.currentTime = 0;

            birthdayMusic.play().catch(error => {
                console.log("Music could not start:", error);
            });

        }

        // Confetti
        createConfetti(120);

        // Balloons
        createBalloons();

        // Fireworks
        createFireworks();

        // Go to celebration screen
        setTimeout(() => {

            showScreen(celebrationScreen);

        }, 2500);

    });

}


// ======================================================
// CAKE NEXT BUTTON
// ======================================================

if (cakeNextBtn) {

    cakeNextBtn.addEventListener("click", () => {

        showScreen(cardScreen);

        // Continue visual effects on card screen
        createBalloons();
        createFireworks();

    });

}


// ======================================================
// OPEN GREETING CARD
// ======================================================

if (openCardBtn) {

    openCardBtn.addEventListener("click", () => {

        greetingCard.classList.add("opened");

        openCardBtn.style.display = "none";

        // Create NEXT button after card opens
        setTimeout(() => {

            createCardNextButton();

        }, 1700);

    });

}


// ======================================================
// CREATE NEXT BUTTON FOR OPEN CARD
// ======================================================

function createCardNextButton() {

    // Don't create it twice
    if (document.getElementById("cardNextBtn")) {
        return;
    }

    const button = document.createElement("button");

    button.id = "cardNextBtn";

    button.textContent = "NEXT";

    button.style.position = "absolute";
    button.style.bottom = "35px";
    button.style.left = "50%";
    button.style.transform = "translateX(-50%)";
    button.style.padding = "13px 35px";
    button.style.border = "1px solid rgba(255,255,255,0.5)";
    button.style.borderRadius = "50px";
    button.style.background = "rgba(255,255,255,0.1)";
    button.style.color = "white";
    button.style.fontSize = "14px";
    button.style.letterSpacing = "3px";
    button.style.cursor = "pointer";
    button.style.zIndex = "100";
    button.style.backdropFilter = "blur(10px)";
    button.style.boxShadow =
        "0 0 25px rgba(255,255,255,0.15)";

    cardScreen.appendChild(button);


    // NEXT → FINAL SCREEN
    button.addEventListener("click", () => {

        showScreen(finalScreen);

        // Try to close after the final screen
        setTimeout(() => {

            window.close();

        }, 4000);

    });

}


// ======================================================
// CONFETTI
// ======================================================

function createConfetti(amount = 80) {

    const container =
        document.getElementById("confettiContainer");

    if (!container) {
        return;
    }

    for (let i = 0; i < amount; i++) {

        const piece = document.createElement("span");

        piece.classList.add("confetti-piece");

        piece.style.left =
            Math.random() * 100 + "%";

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        piece.style.animationDuration =
            2 + Math.random() * 3 + "s";

        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        container.appendChild(piece);

    }

}


// ======================================================
// BALLOONS
// ======================================================

function createBalloons() {

    const containers =
        document.querySelectorAll(".balloon-container");

    if (containers.length === 0) {
        return;
    }

    containers.forEach(container => {

        // Avoid creating too many balloons
        if (container.children.length > 15) {
            return;
        }

        for (let i = 0; i < 10; i++) {

            const balloon =
                document.createElement("div");

            balloon.classList.add("balloon");

            balloon.style.left =
                Math.random() * 100 + "%";

            balloon.style.animationDelay =
                Math.random() * 5 + "s";

            balloon.style.animationDuration =
                8 + Math.random() * 6 + "s";

            container.appendChild(balloon);

        }

    });

}


// ======================================================
// FIREWORKS
// ======================================================

function createFireworks() {

    const containers =
        document.querySelectorAll(".fireworks-container");

    if (containers.length === 0) {
        return;
    }

    containers.forEach(container => {

        // Create several fireworks
        for (let i = 0; i < 6; i++) {

            setTimeout(() => {

                createSingleFirework(container);

            }, i * 900);

        }

    });

}


// ======================================================
// SINGLE FIREWORK
// ======================================================

function createSingleFirework(container) {

    const firework =
        document.createElement("div");

    firework.classList.add("firework");

    firework.style.left =
        (15 + Math.random() * 70) + "%";

    firework.style.top =
        (15 + Math.random() * 45) + "%";

    container.appendChild(firework);

    setTimeout(() => {

        firework.remove();

    }, 1800);

}


// ======================================================
// START EVERYTHING
// ======================================================

// Make sure countdown screen is visible first
showScreen(countdownScreen);

// Start countdown
runCountdown();