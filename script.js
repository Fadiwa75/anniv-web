const typedText = document.getElementById("typed-text");
const surpriseBtn = document.getElementById("surpriseBtn");
const finalMessage = document.getElementById("finalMessage");

const message = `Hi sayang,

Terimakasih sudah bertahan sejauh ini,
bertahan dari naik turun emosi yang kita jalani bersama.

Terimakasih sudah menjadi seseorang yang membuatku merasa hidup,
merasa dicintai, merasa dihargai.

Entah sudah berapa maaf yang kita laluin, 
berapa salah dan lupa, tapi kita masih bertahan.

Mungkin ini juga bukan hadiah yang mewah,
bukan hadiah yang mahal juga, tapiii semoga kamu suka.

Aku bangga sama kamu, melihat betapa kamu berhasil sekarang,
betapa bahagianya kamu, betapa pinternya kamu sekarang.

I love you more than anything Annisa. I love you.
Semoga kita selalu bersama kaya lagu ini hehe

Oh, dan juga Terimakasih ya, untuk semua hal kecil yang kamu lakuin.
Bangunin aku walau susah bangun.
Tetep dengerin aku walau kamu bete bete dulu.
Akrab sama keluargaku
Untuk semua tawa, perhatian, dan rasa nyaman yang kamu kasih.

Aku harap di anniversary ini,
Kamu tau kalau :
Kamu dicintai, sangat dicintai.

Happy anniversary, and thank you for being my favorite person. 💜`;

let letterIndex = 0;

function typeLetter() {
  if (letterIndex < message.length) {
    typedText.textContent += message.charAt(letterIndex);
    letterIndex++;
    setTimeout(typeLetter, 35);
  }
}

function createPurpleHearts() {
  const symbols = ["💜", "✨", "💜", "💫"];

  for (let i = 0; i < 28; i++) {
    const heart = document.createElement("div");
    heart.classList.add("pop-heart");
    heart.innerText = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = Math.random() * 100 + "vh";
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 2800);
  }
}

window.addEventListener("load", () => {
  typeLetter();
});

surpriseBtn.addEventListener("click", () => {
  finalMessage.classList.remove("hidden");
  createPurpleHearts();
});

const quizData = [
  {
    question: "1. Apa warna favorit aku? 💜",
    options: ["Putih", "Hitam", "Ungu"],
    correct: 1
  },
  {
    question: "2. Kapan tanggal kita jadian? 📅",
    options: ["14 April", "16 April", "20 April"],
    correct: 1
  },
  {
    question: "3. Berapa kali kita pernah putus? 😆",
    options: ["1 kali", "2 kali", "3 kali"],
    correct: 1
  }
];

const quizContainer = document.getElementById("quizContainer");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");
const restartQuizBtn = document.getElementById("restartQuizBtn");
const quizProgress = document.getElementById("quizProgress");
const progressFill = document.getElementById("progressFill");
const quizResultCard = document.getElementById("quizResultCard");
const quizResultTitle = document.getElementById("quizResultTitle");
const quizResultText = document.getElementById("quizResultText");
const surpriseModal = document.getElementById("surpriseModal");
const closeModal = document.getElementById("closeModal");

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

function loadQuestion() {
  const currentQuiz = quizData[currentQuestion];

  quizProgress.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
  progressFill.style.width = `${((currentQuestion + 1) / quizData.length) * 100}%`;

  quizContainer.innerHTML = `
    <div class="quiz-question-card">
      <h3>${currentQuiz.question}</h3>
      ${currentQuiz.options
        .map(
          (option, index) => `
            <label class="quiz-option">
              <input type="radio" name="quizOption" value="${index}">
              ${option}
            </label>
          `
        )
        .join("")}
    </div>
  `;

  selectedAnswer = null;
  quizResultCard.classList.add("hidden");

  const options = document.querySelectorAll('input[name="quizOption"]');
  options.forEach((option) => {
    option.addEventListener("change", (e) => {
      selectedAnswer = Number(e.target.value);
    });
  });

  nextQuestionBtn.textContent =
    currentQuestion === quizData.length - 1 ? "Finish" : "Next";
}

nextQuestionBtn.addEventListener("click", () => {
  if (selectedAnswer === null) {
    quizResultCard.classList.remove("hidden");
    quizResultTitle.textContent = "Oops 💜";
    quizResultText.textContent = "Pilih salah satu jawaban dulu yaa.";
    return;
  }

  if (selectedAnswer === quizData[currentQuestion].correct) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showQuizResult();
  }
});

function showQuizResult() {
  quizContainer.innerHTML = "";
  nextQuestionBtn.style.display = "none";
  restartQuizBtn.classList.remove("hidden");
  quizProgress.textContent = "Finished";
  progressFill.style.width = "100%";
  quizResultCard.classList.remove("hidden");

  if (score === quizData.length) {
    quizResultTitle.textContent = "Perfect score 💜";
    quizResultText.textContent =
      "Kamu jawab semuanya dengan benar. Kamu berhasil unlock sesuatu yang spesial.";
    surpriseModal.classList.remove("hidden");
    createPurpleHearts();
  } else if (score >= 2) {
    quizResultTitle.textContent = `Skor kamu ${score}/${quizData.length} 💜`;
    quizResultText.textContent =
      "Bagus banget. Tinggal sedikit lagi buat dapet perfect score. Coba lagi yaa sayang.";
  } else {
    quizResultTitle.textContent = `Skor kamu ${score}/${quizData.length} 😆`;
    quizResultText.textContent =
      "Masih kurang tepat nih, tapi gapapa. Justru itu alasan kamu harus main lagi.";
  }
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  selectedAnswer = null;

  nextQuestionBtn.style.display = "inline-block";
  restartQuizBtn.classList.add("hidden");
  quizResultCard.classList.add("hidden");

  loadQuestion();
}

restartQuizBtn.addEventListener("click", restartQuiz);

closeModal.addEventListener("click", () => {
  surpriseModal.classList.add("hidden");
});

window.addEventListener("click", (e) => {
  if (e.target === surpriseModal) {
    surpriseModal.classList.add("hidden");
  }
});

loadQuestion();

const bgMusic = document.getElementById("bgMusic");

document.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play();
  }
}, { once: true });

bgMusic.volume = 0.3;