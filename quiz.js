const selectedCategory =
localStorage.getItem("selectedCategory");

const questions =
quizData[selectedCategory] || [];

const quizCategory =
document.getElementById("quizCategory");

const questionElement =
document.getElementById("question");

const optionsElement =
document.getElementById("options");

const nextBtn =
document.getElementById("nextBtn");

const timerElement =
document.getElementById("timer");

const progressBar =
document.getElementById("progressBar");

const scoreElement =
document.getElementById("score");

const questionNumber =
document.getElementById("questionNumber");

const accuracyElement =
document.getElementById("accuracy");

const resultModal =
document.getElementById("resultModal");

const finalScore =
document.getElementById("finalScore");

const finalMessage =
document.getElementById("finalMessage");

const restartBtn =
document.getElementById("restartBtn");

const correctSound =
document.getElementById("correctSound");

const wrongSound =
document.getElementById("wrongSound");



quizCategory.innerText =
selectedCategory;



let currentQuestion = 0;

let score = 0;

let timer;

let timeLeft = 15;



/* LOAD QUESTION */

function loadQuestion(){

    resetState();

    const q = questions[currentQuestion];

    questionElement.innerText =
    q.question;

    questionNumber.innerText =
    `${currentQuestion + 1} / ${questions.length}`;

    progressBar.style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;



    q.options.forEach(option => {

        const button =
        document.createElement("button");

        button.innerText = option;

        button.classList.add("option-btn");

        button.addEventListener(
            "click",
            () => checkAnswer(button,q.answer)
        );

        optionsElement.appendChild(button);

    });

    startTimer();
}



/* RESET */

function resetState(){

    optionsElement.innerHTML = "";

    nextBtn.style.display = "none";

    clearInterval(timer);

    timeLeft = 15;

    timerElement.innerText = timeLeft;
}



/* TIMER */

function startTimer(){

    timer = setInterval(() => {

        timeLeft--;

        timerElement.innerText = timeLeft;

        if(timeLeft <= 5){

            timerElement.style.color = "#ef4444";
        }

        if(timeLeft <= 0){

            clearInterval(timer);

            nextQuestion();
        }

    },1000);
}



/* ANSWER CHECK */

function checkAnswer(selectedBtn,correctAnswer){

    clearInterval(timer);

    const buttons =
    document.querySelectorAll(".option-btn");



    buttons.forEach(button => {

        if(button.innerText === correctAnswer){

            button.classList.add("correct");
        }

        button.disabled = true;

    });



    if(selectedBtn.innerText === correctAnswer){

        score++;

        scoreElement.innerText = score;

        correctSound.play();

        selectedBtn.classList.add("correct");
    }

    else{

        wrongSound.play();

        selectedBtn.classList.add("wrong");
    }



    const accuracy =
    Math.round((score / (currentQuestion + 1)) * 100);

    accuracyElement.innerText =
    `${accuracy}%`;



    nextBtn.style.display =
    "inline-block";
}



/* NEXT QUESTION */

function nextQuestion(){

    currentQuestion++;

    timerElement.style.color =
    "white";

    if(currentQuestion < questions.length){

        loadQuestion();
    }

    else{

        showResult();
    }
}



nextBtn.addEventListener(
    "click",
    nextQuestion
);



/* RESULT */

function showResult(){

    resultModal.classList.remove("hidden");

    const percentage =
    Math.round((score / questions.length) * 100);

    finalScore.innerText =
    `${percentage}%`;
    saveLeaderboard(percentage);
    saveAnalytics(percentage);



    if(percentage >= 80){

        finalMessage.innerText =
        "Excellent Performance 🚀";
    }

    else if(percentage >= 50){

        finalMessage.innerText =
        "Good Job 👏";
    }

    else{

        finalMessage.innerText =
        "Keep Practicing 📘";
    }
}



/* RESTART */

restartBtn.addEventListener(
    "click",
    () => {

        window.location.href =
        "dashboard.html";

    }
);
function saveLeaderboard(scorePercentage){

    const username =
    localStorage.getItem("techverseUser");

    if(!username) return;

    let leaderboard =
    JSON.parse(
        localStorage.getItem("leaderboard")
    ) || [];



    leaderboard.push({

        name: username,

        category: selectedCategory,

        score: scorePercentage
    });



    leaderboard.sort(
        (a,b) => b.score - a.score
    );



    leaderboard =
    leaderboard.slice(0,5);



    localStorage.setItem(
        "leaderboard",
        JSON.stringify(leaderboard)
    );
}
function saveAnalytics(scorePercentage){

    let analytics =
    JSON.parse(
        localStorage.getItem("analytics")
    ) || [];

    analytics.push(scorePercentage);

    localStorage.setItem(
        "analytics",
        JSON.stringify(analytics)
    );
}


/* START QUIZ */

loadQuestion();