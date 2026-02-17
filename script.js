import quizData from "./quizData.js"

const form = document.querySelector(".quiz__form")
const formSubmitBtn = document.querySelector(".quiz__submit-button")
const quizResultsBox = document.querySelector(".quiz__results")
const quizDescription = document.querySelector(".quiz__description")
const resetBtn = document.getElementById("resetBtn");
const timerElement = document.getElementById("timerDisplay");

let isResultsBoxShowed = false;
let timerInterval;
// On stocke les questions affichées pour que le score soit toujours juste
let currentQuestions = [...quizData.questions]; 

// --- FONCTIONS ---

function addQuizContent(questions) {
    const fragment = document.createDocumentFragment()
    questions.forEach((currentQuestion, index) => { // On récupère l'index pour le délai
        const questionBlock = document.createElement("div")
        questionBlock.className = "quiz__question-block fade-in" // Ajout de la classe
        questionBlock.id = currentQuestion.id
        
        // OPTIONNEL : Un léger délai décalé pour un effet de "cascade"
        questionBlock.style.animationDelay = `${index * 0.1}s`;
        
        const questionText = document.createElement("p")
        questionText.className = "quiz__question"
        questionText.textContent = currentQuestion.question
        questionBlock.appendChild(questionText)

        currentQuestion.options.forEach((option) => {
            const inputGroup = document.createElement("div")
            inputGroup.className = "quiz__input-group"

            const radioInput = document.createElement("input")
            radioInput.type = "radio"
            radioInput.className = "quiz__radio-input"
            radioInput.id = `${currentQuestion.id}-${option.value}`
            radioInput.name = currentQuestion.id
            radioInput.value = option.value

            const label = document.createElement("label")
            label.className = "quiz__label"
            label.htmlFor = radioInput.id
            label.textContent = option.label

            inputGroup.appendChild(radioInput)
            inputGroup.appendChild(label)
            questionBlock.appendChild(inputGroup)
        })
        fragment.appendChild(questionBlock)
    })
    form.insertBefore(fragment, formSubmitBtn)
}

function startTimer(duration) {
    clearInterval(timerInterval); 
    let timeLeft = duration;
    
    timerInterval = setInterval(() => {
        timeLeft--;
        timerElement.textContent = `Temps restant : ${timeLeft}s`;
        
        if (timeLeft <= 10) timerElement.style.color = "red";
        else timerElement.style.color = "#ff6565";

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleSubmit(new Event('submit'));
            alert("Temps écoulé !");
        }
    }, 1000);
}

function updateProgressBar() {
    const totalQuestions = quizData.questions.length;
    const answeredQuestions = new Set();
    document.querySelectorAll('.quiz__radio-input:checked').forEach(input => {
        answeredQuestions.add(input.name);
    });
    const progress = (answeredQuestions.size / totalQuestions) * 100;
    document.getElementById('progressBar').style.width = `${progress}%`;
}

function getResult() {
    // On utilise currentQuestions (l'ordre actuel affiché)
    const results = currentQuestions.map(question => {
        const selectedOption = document.querySelector(`input[name="${question.id}"]:checked`);
        const correctResponse = quizData.responses.find(res => res.id === question.id);
        const isCorrect = selectedOption ? selectedOption.value === correctResponse.answer : false;

        return {
            id: question.id,
            correct: isCorrect,
            userAnswer: selectedOption ? selectedOption.value : null
        };
    });
    showResults(results)
    addColors(results)
}

function showResults(results) {
    if (!isResultsBoxShowed) {
        quizResultsBox.style.display = "block"
        isResultsBoxShowed = true;
    }
    const goodResponses = results.filter(response => response.correct === true)
    
    // Correction ici : on compare par rapport au nombre total de réponses attendues
    const hasFinishedQuiz = goodResponses.length === quizData.responses.length

    if (!hasFinishedQuiz) {
        quizDescription.textContent = `Résultat : ${goodResponses.length}/${quizData.questions.length}, retentez votre chance. 🥺`      
    } else {
        quizDescription.textContent = `Bravo : ${goodResponses.length}/${quizData.questions.length}. 🏆`
    }
}

function addColors(results) {
    results.forEach(response => {
        const element = document.getElementById(response.id);
        if (element) {
            element.style.outline = response.correct ? "3px solid #3da406" : "3px solid #ff6565";
        }
    })
}

function resetQuiz() {
    // 1. Mélanger et mettre à jour la référence actuelle
    currentQuestions = [...quizData.questions].sort(() => Math.random() - 0.5);

    // 2. Nettoyer le DOM
    const blocks = document.querySelectorAll(".quiz__question-block");
    blocks.forEach(b => b.remove());

    // 3. Recréer le contenu
    addQuizContent(currentQuestions);

    // 4. Reset interface
    form.reset();
    quizResultsBox.style.display = "none";
    isResultsBoxShowed = false;
    document.getElementById('progressBar').style.width = "0%";
    
    // 5. Relancer le temps et scroller
    startTimer(60); 
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleSubmit(e) {
    e.preventDefault();
    clearInterval(timerInterval);
    getResult();
}

// --- INITIALISATION ---

addQuizContent(currentQuestions);
startTimer(60);

form.addEventListener("submit", handleSubmit);

form.addEventListener("input", (e) => {
    if (e.target.matches(".quiz__radio-input")) {
        const block = document.getElementById(e.target.name)
        if (block) block.style.outline = "none"
    }
    updateProgressBar();
});

resetBtn.addEventListener("click", resetQuiz);