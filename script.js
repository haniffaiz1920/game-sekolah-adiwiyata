const questions = [
  {
    question: "Apa tujuan utama program Adiwiyata?",
    answers: [
      "Membuat sekolah mewah",
      "Menumbuhkan kepedulian lingkungan",
      "Menambah jam pelajaran"
    ],
    correct: 1
  },
  {
    question: "Sampah plastik termasuk jenis sampah?",
    answers: ["Organik", "Anorganik", "B3"],
    correct: 1
  },
  {
    question: "3R dalam Adiwiyata berarti?",
    answers: [
      "Reduce, Reuse, Recycle",
      "Rapi, Rajin, Resik",
      "Ringkas, Rutin, Ramah"
    ],
    correct: 0
  },
  {
    question: "Perilaku ramah lingkungan di sekolah adalah?",
    answers: [
      "Membuang sampah sembarangan",
      "Mematikan lampu setelah dipakai",
      "Membiarkan kran air menyala"
    ],
    correct: 1
  }
];

let currentIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");

function showQuestion() {
  answersEl.innerHTML = "";
  const q = questions[currentIndex];
  questionEl.textContent = q.question;

  q.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    btn.onclick = () => checkAnswer(index);
    answersEl.appendChild(btn);
  });
}

function checkAnswer(index) {
  if (index === questions[currentIndex].correct) {
    score++;
    alert("✅ Jawaban benar!");
  } else {
    alert("❌ Jawaban salah!");
  }
  scoreEl.textContent = "Skor: " + score;
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    questionEl.textContent = "🎉 Game Selesai!";
    answersEl.innerHTML = "Skor akhir kamu: " + score;
    nextBtn.style.display = "none";
  }
});

showQuestion();
