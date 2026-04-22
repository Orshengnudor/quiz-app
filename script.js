const questions = [
  {
    question: "What is 2 + 2?",
    answers: ["3", "4", "5", "6"],
    correct: 1
  },
  {
    question: "Capital of France?",
    answers: ["Berlin", "Madrid", "Paris", "Rome"],
    correct: 2
  },
  {
    question: "Which is a programming language?",
    answers: ["HTML", "CSS", "JavaScript", "Photoshop"],
    correct: 2
  }
];

let currentIndex = 0;
let score = 0;
let selected = null;

function loadQuestion() {
  const q = questions[currentIndex];

  document.getElementById("question").innerText = q.question;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.answers.forEach((ans, index) => {
    const btn = document.createElement("div");
    btn.className = "answer";
    btn.innerText = ans;

    btn.onclick = () => {
      selected = index;
    };

    answersDiv.appendChild(btn);
  });
}

function nextQuestion() {
  if (selected === null) return;

  if (selected === questions[currentIndex].correct) {
    score++;
  }

  selected = null;
  currentIndex++;

  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz").style.display = "none";

  document.getElementById("result").style.display = "block";
  document.getElementById("result").innerText =
    `You scored ${score} / ${questions.length}`;
}

loadQuestion();
