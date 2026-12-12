const quizForm = document.getElementById("quizForm");
const results = document.getElementById("results");


function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(char) {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return characters[char];
    });
}

// Correct answers for all six questions
const correctAnswers = {
    q1: "hypertext transfer protocol",
    q2: "443",
    q3: "HTTPS",
    q4: "80",
    q5: "TLS",
    q6: ["encryption", "authentication", "integrity"]
};

// Grade the quiz when submitted
quizForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (quizSubmitted) {
    return;
}
    quizSubmitted = true;
    clearInterval(countdown);
    // Lock answers after submission
const inputs = quizForm.querySelectorAll("input");

inputs.forEach(function(input) {
    input.disabled = true;
});

    let score = 0;
    let feedback = "";

    // Grade questions 1 and 2
    for (let i = 1; i <= 2; i++) {
        let question = "q" + i;

        let answer = document.getElementById(question)
            .value.trim().toLowerCase();

        let correct = answer === correctAnswers[question];

        if (correct) {
            score++;
        }

        
        feedback += `<p style="color: ${correct ? 'green' : 'red'}">
            Question ${i}: ${correct ? 'Correct' : 'Incorrect'} 
            (${correct ? 1 : 0}/1 point)<br>
            Your Answer: ${escapeHTML(answer) || "No answer"}<br>
            Correct Answer: ${escapeHTML(correctAnswers[question])}
</p>`;

    }

    // Grade questions 3, 4, and 5
    for (let i = 3; i <= 5; i++) {
        let question = "q" + i;

        let selected = document.querySelector(
            `input[name="${question}"]:checked`
        );

        let answer = selected ? selected.value : "";
        let correct = answer === correctAnswers[question];

        if (correct) {
            score++;
        }

        feedback += `<p style="color: ${correct ? 'green' : 'red'}">
            Question ${i}: ${correct ? 'Correct' : 'Incorrect'} 
            (${correct ? 1 : 0}/1 point)<br>
            Your Answer: ${answer || "No answer"}<br>
            Correct Answer: ${correctAnswers[question]}
</p>`;
    }

    // Grade question 6 (multiple selection)
    let selectedAnswers = Array.from(
        document.querySelectorAll('input[name="q6"]:checked')
    ).map(input => input.value);

    let correct = selectedAnswers.length === correctAnswers.q6.length &&
        correctAnswers.q6.every(answer => selectedAnswers.includes(answer));

    if (correct) {
        score++;
    }

    feedback += `<p style="color: ${correct ? 'green' : 'red'}">
        Question 6: ${correct ? 'Correct' : 'Incorrect'} 
        (${correct ? 1 : 0}/1 point)<br>
        Your Answer: ${selectedAnswers.join(", ") || "No answer"}<br>
        Correct Answer: ${correctAnswers.q6.join(", ")}
    </p>`;

    // Display final score
    let percentage = (score / 6) * 100;
    let passed = percentage >= 70;
    // Calculate how long the quiz took
    let timeUsed = 600 - timeLeft;

    let minutesUsed = Math.floor(timeUsed / 60);
    let secondsUsed = timeUsed % 60;

    let timeTaken = `${minutesUsed} minute(s) and ${secondsUsed} second(s)`;

    
    results.innerHTML = `
        <h2>Quiz Results</h2>

        <h3>Score: ${score}/6 (${percentage.toFixed(1)}%)</h3>

        <h3 style="color: ${passed ? 'green' : 'red'}">
            ${passed ? 'PASS' : 'FAIL'}
        </h3>

        <p><strong>Time Taken:</strong> ${timeTaken}</p>

        <h3>Question Breakdown</h3>
        ${feedback}
`;

});

let timeLeft = 600; // 600 seconds = 10 minutes
let quizSubmitted = false;

const timerDisplay = document.getElementById("timer");

let countdown = setInterval(function() {
    if (quizSubmitted) {
        return;
    }

    timeLeft--;

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timerDisplay.textContent =
        `${minutes}:${seconds.toString().padStart(2, "0")}`;

    if (timeLeft <= 0) {
        clearInterval(countdown);
        alert("Time is up! Your quiz will be submitted.");
        quizForm.requestSubmit();
    }
}, 1000);

const resetBtn = document.getElementById("resetBtn");

// Unlock all answers for another attempt
resetBtn.addEventListener("click", function() {

    // Unlock all answers for another attempt
    const inputs = quizForm.querySelectorAll("input");

    inputs.forEach(function(input) {
        input.disabled = false;
    });

    // Reset quiz status
    quizSubmitted = false;

    // Reset the timer to 10 minutes
    timeLeft = 600;
    timerDisplay.textContent = "10:00";

    // Remove previous results
    results.innerHTML = "";

    // Stop the old timer
    clearInterval(countdown);

    // Start a new countdown
    countdown = setInterval(function() {

        if (quizSubmitted) {
            return;
        }

        timeLeft--;

        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;

        timerDisplay.textContent =
            `${minutes}:${seconds.toString().padStart(2, "0")}`;

        if (timeLeft <= 0) {
            clearInterval(countdown);
            alert("Time is up! Your quiz will be submitted.");
            quizForm.requestSubmit();
        }

    }, 1000);
});

