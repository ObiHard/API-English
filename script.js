let score = 0;
let level = 1;
let currentQuestion = 0;

const questions = [
    { word: "cat", correct: "кот", options: ["кот", "собака", "птица"] },
    { word: "dog", correct: "собака", options: ["кошка", "собака", "рыба"] },
    { word: "apple", correct: "яблоко", options: ["груша", "яблоко", "виноград"] }
];

const questionContainer = document.getElementById("question-container");
const answersContainer = document.getElementById("answers");
const scoreDisplay = document.getElementById("score");
const levelDisplay = document.getElementById("level");
const nextBtn = document.getElementById("next-btn");

function showQuestion() {
    const q = questions[currentQuestion];
    questionContainer.innerHTML = `Переведи слово: <b>${q.word}</b>`;
    answersContainer.innerHTML = "";
    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.onclick = () => checkAnswer(option);
        answersContainer.appendChild(btn);
    });
}

function checkAnswer(answer) {
    if (answer === questions[currentQuestion].correct) {
        score += 10;
    } else {
        score -= 2;
    }
    scoreDisplay.textContent = `Очки: ${score}`;
    nextBtn.style.display = "block";
}

nextBtn.onclick = () => {
    currentQuestion++;
    if (currentQuestion >= questions.length) {
        level++;
        currentQuestion = 0;
        alert("Поздравляем! Новый уровень!");
        levelDisplay.textContent = `Уровень: ${level}`;
    }
    nextBtn.style.display = "none";
    showQuestion();
};

showQuestion();
