const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("start-btn");
const quizScreen = document.getElementById("quiz-screen");
const questionText = document.getElementById("question-text");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const answersContainer = document.getElementById("answers-container");
const progress = document.getElementById("progress");
const resultScreen = document.getElementById("result-screen");
const totalScoreSpan = document.getElementById("total-score");
const resultMsg = document.getElementById("result-msg");
const restartBtn = document.getElementById("restart-btn");

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;
startBtn.addEventListener("click", startQuiz);

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestions();
}

function showQuestions() {
    answersDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];

  questionText.textContent = currentQuestion.question;
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  totalQuestionSpan.textContent = quizQuestions.length;
  scoreSpan.textContent = score;
  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;

  progress.style.width = progressPercent + "%";
  showAnswer(currentQuestion);
}

function showAnswer(currentQuestion) {
answersContainer.innerHTML = '';
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.classList.add("answer-btn");
    button.textContent = answer.text;
    button.dataset.correct = answer.correct;
    answersContainer.appendChild(button);

    button.addEventListener("click", selectAnswer);
  });
}

function selectAnswer(event) {
if(answersDisabled) return;
answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";



  Array.from(answersContainer.children).forEach((button) => {
    console.log(button);

    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }



  setTimeout(() => {
     currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
       
      showQuestions();
    } else {
      showResults();
    }
  }, 1000);
}



function showResults(){

  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
totalScoreSpan.textContent = score;
    const perchantage = (score/quizQuestions.length)*100;

    

if(perchantage >= 100){
resultMsg.textContent = "Perfect! You're a genius!";

}else if(perchantage >= 80){
resultMsg.textContent = "Great job! You know your stuff!";
}else if(perchantage >= 60){
resultMsg.textContent = "Good effort! Keep learning!";
}
else if(perchantage >= 40){
resultMsg.textContent = "Not bad! Try again to improve!";
}
else{
resultMsg.textContent = "Keep studying! You'll get better!";
}





}


restartBtn.addEventListener('click',restartQuiz);

function restartQuiz(){
resultScreen.classList.remove('active');
quizScreen.classList.add('active');

startQuiz();
}