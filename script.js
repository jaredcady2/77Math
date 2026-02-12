let score = 0;
let correctAnswer;

function generateQuestion() {
    // Choose two numbers between 1 and 12
    let a = Math.floor(Math.random() * 12) + 1;
    let b = Math.floor(Math.random() * 12) + 1;
    
    // Random operator
    let operators = ["+", "-", "*"];
    let op = operators[Math.floor(Math.random() * operators.length)];

    document.getElementById("question").textContent = `What is ${a} ${op} ${b}?`;

    if (op === "+") correctAnswer = a + b;
    if (op === "-") correctAnswer = a - b;
    if (op === "*") correctAnswer = a * b;

    document.getElementById("answer").value = "";
    document.getElementById("feedback").textContent = "";
    document.getElementById("nextBtn").style.display = "none";
}

document.getElementById("submitBtn").addEventListener("click", function() {
    let userAnswer = parseInt(document.getElementById("answer").value);

    if (userAnswer === correctAnswer) {
        document.getElementById("feedback").textContent = "✅ Correct!";
        score++;
    } else {
        document.getElementById("feedback").textContent = `❌ Incorrect. The answer is ${correctAnswer}.`;
    }

    document.getElementById("score").textContent = score;
    document.getElementById("nextBtn").style.display = "inline-block";
});

document.getElementById("nextBtn").addEventListener("click", generateQuestion);

// Start game
generateQuestion();
