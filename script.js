// 🎯 Quiz Questions
let quizData = [
    {
        question: "Which is the largest animal in the world?",
        options: [
            { text: "Shark", correct: false },
            { text: "Blue Whale", correct: true },
            { text: "Elephant", correct: false },
            { text: "Giraffe", correct: false }
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: [
            { text: "Earth", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Saturn", correct: false }
        ]
    },
    {
        question: "Who wrote the national anthem of India?",
        options: [
            { text: "Rabindranath Tagore", correct: true },
            { text: "Mahatma Gandhi", correct: false },
            { text: "Jawaharlal Nehru", correct: false },
            { text: "Subhash Chandra Bose", correct: false }
        ]
    },
    {
        question: "What is the capital of Japan?",
        options: [
            { text: "Seoul", correct: false },
            { text: "Beijing", correct: false },
            { text: "Tokyo", correct: true },
            { text: "Bangkok", correct: false }
        ]
    },
    {
        question: "Which gas do plants release during photosynthesis?",
        options: [
            { text: "Carbon Dioxide", correct: false },
            { text: "Oxygen", correct: true },
            { text: "Nitrogen", correct: false },
            { text: "Hydrogen", correct: false }
        ]
    },
    {
        question: "Who is known as the Father of Computers?",
        options: [
            { text: "Charles Babbage", correct: true },
            { text: "Alan Turing", correct: false },
            { text: "Bill Gates", correct: false },
            { text: "Steve Jobs", correct: false }
        ]
    }
];

// 📌 Selecting Elements
let quesText = document.getElementById("question");
let ansBox = document.getElementById("answer-button");
let nextBtn = document.getElementById("next-btn");

let index = 0;  // current question index
let score = 0;  // total correct answers

// 🚀 Start Quiz
function startQuiz() {
    index = 0;
    score = 0;
    nextBtn.textContent = "Next";
    showQuestion();
}

// 🧠 Show current question
function showQuestion() {
    reset(); // clear old answers
    let data = quizData[index];
    quesText.textContent = `${index + 1}. ${data.question}`;

    data.options.forEach(opt => {
        let btn = document.createElement("button");
        btn.textContent = opt.text;
        btn.classList.add("btn");
        ansBox.appendChild(btn);

        if (opt.correct) btn.dataset.correct = true;

        btn.addEventListener("click", selectOption);
    });
}

// 🔄 Reset for next question
function reset() {
    nextBtn.style.display = "none";
    ansBox.innerHTML = "";
}

// ✅ When user selects an answer
function selectOption(e) {
    let chosen = e.target;
    let isRight = chosen.dataset.correct === "true";

    if (isRight) {
        chosen.classList.add("correct");
        score++;
    } else {
        chosen.classList.add("incorrect");
    }

    Array.from(ansBox.children).forEach(btn => {
        if (btn.dataset.correct === "true") btn.classList.add("correct");
        btn.disabled = true;
    });

    nextBtn.style.display = "block";
}

// 📊 Show final score
function showResult() {
    reset();
    quesText.textContent = `🎉 You scored ${score} out of ${quizData.length}!`;
    nextBtn.textContent = "Play Again";
    nextBtn.style.display = "block";
}

// ⏭ Handle next button
function handleNext() {
    index++;
    if (index < quizData.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// ▶ Button click event
nextBtn.addEventListener("click", () => {
    if (index < quizData.length) handleNext();
    else startQuiz();
});

// 🟢 Start the quiz initially
startQuiz();
