const passageText = document.getElementById("passage");
const newPassageBtn = document.getElementById("new-passage-btn");
const durations = document.querySelectorAll(".duration-option");

const timer = document.getElementById("timer");
const typingInput = document.getElementById("typing-input");
const restartBtn = document.getElementById("restart-btn");
const chars = document.getElementById("characters");
const accuracy = document.getElementById("accuracy");
const passageStatus = document.querySelector(".passage-status");

// Test state
let selectedDuration = 30;
let currentDuration = 30;
let testStarted = false;
let intervalId = null;

let originalPassage = "";

// Load a random passage from Flask API
async function loadPassage() {
    try {
        const response = await fetch("/api/passages/random");

        if (!response.ok) {
            throw new Error("Failed to fetch passage");
        }

        const data = await response.json();

        originalPassage = data.passage;
        passageText.textContent = originalPassage;

        resetTimer();
        renderResults();

    } catch (error) {
        passageText.textContent = "Error loading passage";
        console.error(error);
    }
}

// Calculate typing accuracy
function calculateAccuracy() {
    const typedText = typingInput.value;
    const totalTypedCharacters = typedText.length;

    if (totalTypedCharacters === 0) {
        return 0;
    }

    let correctCount = 0;

    for (let i = 0; i < totalTypedCharacters; i++) {
        const originalCharacter = originalPassage[i];
        const typedCharacter = typedText[i];

        if (originalCharacter === typedCharacter) {
            correctCount++;
        }
    }

    return (correctCount / totalTypedCharacters) * 100;
}

function updatePassageHighlight() {

    const typedText = typingInput.value;

    const originalCharacters = originalPassage.split("");

    // Use map() to create a span element for every original character
    const highlightedCharacters = originalCharacters.map((character, index) => {

        const span = document.createElement("span");
        span.textContent = character;

        // Only highlight characters that the user has already typed
        if (index < typedText.length) {

            if (character === typedText[index]) {
                span.classList.add("correct");
            } else {
                span.classList.add("incorrect");
            }
        }
        return span;
    });

    // Check if users types extra characters
    if (typedText.length > originalPassage.length) {

        // Extract only the extra characters 
        const extraCharacters = typedText.slice(originalPassage.length);

        for (const character of extraCharacters) {

            const span = document.createElement("span");
            span.textContent = character;
            span.classList.add("incorrect");

            // Add this span to our array of highlighted characters
            highlightedCharacters.push(span);
        }
    }

    // Replace all existing content inside passageText with our new span elements
    // The ... spread syntax passes each array element as a separate argument
    passageText.replaceChildren(...highlightedCharacters);
}

// Display the current accuracy
function renderResults() {
    if (typingInput.value.length === 0) {
        accuracy.textContent = "--";
        return;
    }

    const finalAccuracy = calculateAccuracy();
    accuracy.textContent = `${finalAccuracy.toFixed(1)}%`;
}

// Start a new passage
newPassageBtn.addEventListener("click", loadPassage);

// Select test duration
durations.forEach((duration) => {
    duration.addEventListener("click", () => {
        selectedDuration = Number(duration.dataset.duration);
        resetTimer();
        renderResults();
    });
});

// Start countdown
function startTimer() {
    if (testStarted) {
        return;
    }

    testStarted = true;
    passageStatus.textContent = "Started";

    intervalId = setInterval(() => {
        currentDuration--;
        timer.textContent = currentDuration;

        if (currentDuration <= 0) {
            endTest();
        }
    }, 1000);
}

// End the test
function endTest() {
    clearInterval(intervalId);
    intervalId = null;

    typingInput.disabled = true;
    passageStatus.textContent = "Test completed!";

    renderResults();
}

// Reset the test
function resetTimer() {
    clearInterval(intervalId);
    intervalId = null;

    currentDuration = selectedDuration;
    timer.textContent = currentDuration;

    typingInput.value = "";
    typingInput.disabled = false;

    chars.textContent = 0;
    testStarted = false;

    passageStatus.textContent = "Ready";

    passageText.textContent = originalPassage;
    accuracy.textContent = "--";
}

// Restart button
restartBtn.addEventListener("click", resetTimer);

// Detect typing
typingInput.addEventListener("input", () => {
    if (!testStarted && typingInput.value.length > 0) {
        startTimer();
    }

    chars.textContent = typingInput.value.length;

    updatePassageHighlight();
    renderResults();
});

// Initial page setup
resetTimer();
loadPassage();
