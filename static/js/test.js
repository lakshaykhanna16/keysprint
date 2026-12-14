const passageText = document.getElementById("passage");
const newPassageBtn = document.getElementById("new-passage-btn");
const durations = document.querySelectorAll(".duration-option");

const timer = document.getElementById("timer");
const typingInput = document.getElementById("typing-input");
const restartBtn = document.getElementById("restart-btn");
const chars = document.getElementById("characters");
const accuracy = document.getElementById("accuracy");
const wpm = document.getElementById("wpm");
const passageStatus = document.querySelector(".passage-status");

// Test state
let selectedDuration = 30;
let currentDuration = 30;
let testStarted = false;
let intervalId = null;
let startTime = null;
let elapsedTime = 0;

let originalPassage = "";

function countCorrectCharacters() {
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

    return correctCount;
}


// Calculate typing accuracy
function calculateAccuracy() {
    const totalTypedCharacters = typingInput.value.length;

    // Avoid division by zero
    if (totalTypedCharacters === 0) {
        return 0;
    }

    return (countCorrectCharacters() / totalTypedCharacters) * 100;
}


function calculateWPM() {
    // No WPM before the test starts
    if (startTime === null) {
        return 0;
    }

    // Update elapsed time only while the test is running
    if (testStarted && !typingInput.disabled) {
        elapsedTime = (Date.now() - startTime) / 1000;
    }

    if (elapsedTime <= 0) {
        return 0;
    }

    const elapsedMinutes = elapsedTime / 60;
    const numerator = countCorrectCharacters() / 5;

    return numerator / elapsedMinutes;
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

    // Check if user types extra characters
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

    // Replace content inside passageText with new span elements
    passageText.replaceChildren(...highlightedCharacters);
    const currentCharacter = passageText.children[typedText.length - 1];

    if (currentCharacter) {
        currentCharacter.scrollIntoView({ block: "nearest" });
    }
}


// Display the results
function renderResults() {
    if (typingInput.value.length === 0) {
        accuracy.textContent = "--";
        wpm.textContent = "--";
        return;
    }

    const finalAccuracy = calculateAccuracy();
    accuracy.textContent = `${finalAccuracy.toFixed(1)}%`;

    const finalWPM = calculateWPM();
    wpm.textContent = finalWPM.toFixed(1);
}


// Start countdown
function startTimer() {
    if (testStarted) {
        return;
    }

    testStarted = true;

    // Record the time when the test starts
    startTime = Date.now();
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

    // Store the final elapsed time in seconds
    elapsedTime = (Date.now() - startTime) / 1000;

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
    startTime = null;
    elapsedTime = 0;
    chars.textContent = 0;
    typingInput.disabled = false;
    testStarted = false;

    passageStatus.textContent = "Ready";

    passageText.textContent = originalPassage;
    accuracy.textContent = "--";
    wpm.textContent = "--";
}


// Update the active duration button
function updateActiveDuration(newDuration) {

    // Remove active class from all duration buttons
    durations.forEach((button) => {
        button.classList.remove("active");
    });

    // Add active class to the selected button
    newDuration.classList.add("active");
}


// Load a random passage from Flask API
async function loadPassage() {
    try {

        const response = await fetch(`/api/passages/random?duration=${selectedDuration}`);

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


// Start a new passage
newPassageBtn.addEventListener("click", loadPassage);


// Select test duration
durations.forEach((duration) => {
    duration.addEventListener("click", () => {

        selectedDuration = Number(duration.dataset.duration);

        updateActiveDuration(duration);

        loadPassage();
    });
});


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
