const questions = [
  "Do you try to keep conversations calm when tension arises?",
  "Do you adjust your words or tone to avoid conflict?",
  "Do you notice discomfort in interactions before others do?",
  "Do you take initiative to resolve misunderstandings?",
  "Do you hold back your opinion to prevent tension?",
  "Do you feel responsible for making interactions go smoothly?",
  "Do you continue conversations when others disengage?",
  "Do you feel drained after these interactions?"
];

// LOCAL STORAGE 
const CONTEXT_KEY = "careLoadContext";
const ANSWERS_KEY = "careLoadAnswers";
const SCORE_KEY = "careLoadScore";

// PAGE 
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");
const page4 = document.getElementById("page4");

const contextSelect = document.getElementById("context");
const quizContainer = document.getElementById("quizContainer");
const progressFill = document.getElementById("progressFill");

const resultContext = document.getElementById("resultContext");
const resultScore = document.getElementById("resultScore");
const resultBox = document.getElementById("resultBox");

// BUTTONS
const startBtn = document.getElementById("startBtn");
const backToIntro = document.getElementById("backToIntro");
const toResearch = document.getElementById("toResearch");
const backToQuiz = document.getElementById("backToQuiz");
const seeResult = document.getElementById("seeResult");
const restartBtn = document.getElementById("restartBtn");
const clearBtn = document.getElementById("clearBtn");

// show only one page
function showPage(pageToShow) {
  const allPages = [page1, page2, page3, page4];

  for (let i = 0; i < allPages.length; i++) {
    allPages[i].classList.remove("active");
  }

  pageToShow.classList.add("active");
}

function buildQuiz() {
  quizContainer.innerHTML = "";

  let savedAnswers = JSON.parse(localStorage.getItem(ANSWERS_KEY)) || {};

  for (let i = 0; i < questions.length; i++) {
    const card = document.createElement("div");
    card.className = "question-card";

    const questionText = document.createElement("p");
    questionText.innerHTML = "<strong>" + (i + 1) + ".</strong> " + questions[i];
    card.appendChild(questionText);

    const circleGroup = document.createElement("div");
    circleGroup.className = "circle-group";

    const options = [
      { text: "Often", value: 2 },
      { text: "Sometimes", value: 1 },
      { text: "Rarely", value: 0 }
    ];

    for (let j = 0; j < options.length; j++) {
      const label = document.createElement("label");
      label.className = "circle-option";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "q" + i;
      input.value = options[j].value;

      if (savedAnswers["q" + i] == options[j].value) {
        input.checked = true;
        label.classList.add("selected");
      }

      input.addEventListener("change", function () {
        // remove selected class from same question
        const sameQuestionInputs = document.querySelectorAll('input[name="q' + i + '"]');
        for (let k = 0; k < sameQuestionInputs.length; k++) {
          sameQuestionInputs[k].parentElement.classList.remove("selected");
        }

        label.classList.add("selected");
        saveAnswers();
      });

      const textSpan = document.createElement("span");
      textSpan.textContent = options[j].text;

      label.appendChild(input);
      label.appendChild(textSpan);
      circleGroup.appendChild(label);
    }

    card.appendChild(circleGroup);
    quizContainer.appendChild(card);
  }

  updateProgress();
}

// save 
function saveAnswers() {
  let answers = {};

  for (let i = 0; i < questions.length; i++) {
    const checkedInput = document.querySelector('input[name="q' + i + '"]:checked');

    if (checkedInput) {
      answers["q" + i] = checkedInput.value;
    }
  }

  localStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));
  localStorage.setItem(CONTEXT_KEY, contextSelect.value);

  updateProgress();
}

function updateProgress() {
  let answers = JSON.parse(localStorage.getItem(ANSWERS_KEY)) || {};
  let answeredCount = Object.keys(answers).length;
  let percent = (answeredCount / questions.length) * 100;

  progressFill.style.width = percent + "%";
}

function allQuestionsAnswered() {
  let answers = JSON.parse(localStorage.getItem(ANSWERS_KEY)) || {};
  return Object.keys(answers).length === questions.length;
}




// function showResult() {
//   let score = Number(localStorage.getItem(SCORE_KEY));
//   let context = localStorage.getItem(CONTEXT_KEY);

//   resultContext.textContent = context;
//   resultScore.textContent = score;

//   document.body.classList.remove("high-load", "medium-load", "low-load");

//   if (score >= 11) {
//     document.body.classList.add("high-load");

//     resultBox.innerHTML = `
//       <h3>High Care Load</h3>
//       <p>You may be carrying a large share of emotional labor in <strong>${context}</strong>. Your answers suggest that you often adjust yourself, manage tension, and absorb discomfort to keep interactions stable.</p>
//       <ul>
//         <li>Try naming what you are already doing.</li>
//         <li>Set one clear boundary in a tense interaction.</li>
//         <li>Ask whether stability is being maintained only by you.</li>
//       </ul>
//     `;
//   } else if (score >= 6) {
//     document.body.classList.add("medium-load");

//     resultBox.innerHTML = `
//       <h3>Moderate Care Load</h3>
//       <p>You seem to share some emotional labor in <strong>${context}</strong>, but you may still be taking on more than you notice.</p>
//       <ul>
//         <li>Notice when you step in automatically.</li>
//         <li>Pause before smoothing over tension.</li>
//         <li>Check whether responsibility is actually shared.</li>
//       </ul>
//     `;
//   } else {
//     document.body.classList.add("low-load");

//     resultBox.innerHTML = `
//       <h3>Lower Reported Care Load</h3>
//       <p>Your answers suggest that you are not consistently carrying the emotional burden in <strong>${context}</strong>, or that you are protecting your energy more actively.</p>
//       <ul>
//         <li>Check whether someone else is carrying hidden labor.</li>
//         <li>Keep responsibility explicit and shared.</li>
//         <li>Reflect on whether this balance feels healthy.</li>
//       </ul>
//     `;
//   }
// }

// BUTTON EVENTS
startBtn.addEventListener("click", function () {
  localStorage.setItem(CONTEXT_KEY, contextSelect.value);
  buildQuiz();
  showPage(page2);
});

backToIntro.addEventListener("click", function () {
  showPage(page1);
});

toResearch.addEventListener("click", function () {
  saveAnswers();

  if (!allQuestionsAnswered()) {
    alert("Please answer all 8 questions first.");
    return;
  }

  showPage(page3);
});

backToQuiz.addEventListener("click", function () {
  showPage(page2);
});

seeResult.addEventListener("click", function () {
  calculateScore();
  showResult();
  showPage(page4);
});

restartBtn.addEventListener("click", function () {
  buildQuiz();
  showPage(page1);
});

clearBtn.addEventListener("click", function () {
  localStorage.removeItem(CONTEXT_KEY);
  localStorage.removeItem(ANSWERS_KEY);
  localStorage.removeItem(SCORE_KEY);

  contextSelect.selectedIndex = 0;
  document.body.classList.remove("high-load", "medium-load", "low-load");

  buildQuiz();
  showPage(page1);
});

// LOAD SAVED CONTEXT WHEN PAGE LOADS
window.addEventListener("load", function () {
  const savedContext = localStorage.getItem(CONTEXT_KEY);

  if (savedContext) {
    contextSelect.value = savedContext;
  }

  buildQuiz();
});