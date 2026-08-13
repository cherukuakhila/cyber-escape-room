 let currentLevel = 1;

let score = 0;

let timeLeft = 600;

let timerInterval;


/* ========================= */
/* START GAME */
/* ========================= */

function startGame() {

    document
        .getElementById("startScreen")
        .classList.remove("active");


    document
        .getElementById("gameScreen")
        .classList.add("active");


    timerInterval =
        setInterval(updateTimer, 1000);

}



/* ========================= */
/* TIMER */
/* ========================= */

function updateTimer() {

    let minutes =
        Math.floor(timeLeft / 60);


    let seconds =
        timeLeft % 60;


    let formattedSeconds =
        seconds < 10
        ? "0" + seconds
        : seconds;


    document
        .getElementById("timer")
        .textContent =
        minutes + ":" + formattedSeconds;


    if (timeLeft <= 0) {

        clearInterval(timerInterval);

        gameOver();

        return;

    }


    timeLeft--;

}



/* ========================= */
/* CHECK ANSWER */
/* ========================= */

function checkAnswer(level, answer) {

    const message =
        document.getElementById(
            "resultMessage"
        );


    /* WRONG ANSWER */

    if (answer === "wrong") {

        message.className =
            "wrong-message";


        message.innerHTML =
            "❌ WRONG ANSWER!<br>" +
            "The next level will NOT open. Try again!";


        return;

    }



    /* CORRECT ANSWER */

    score += 10;


    document
        .getElementById("score")
        .textContent = score;



    /* FINAL LEVEL */

    if (level === 6) {

        message.className =
            "correct-message";


        message.innerHTML =
            "🏆 CORRECT! All challenges completed!";


        setTimeout(function () {

            showSuccess();

        }, 1200);


        return;

    }



    /* NORMAL LEVEL */

    message.className =
        "correct-message";


    message.innerHTML =
        "✅ CORRECT! Level " +
        level +
        " completed.<br>" +
        "Unlocking next level...";



    setTimeout(function () {

        message.innerHTML = "";

        message.className = "";

        showNextLevel(level);

    }, 1200);

}



/* ========================= */
/* NEXT LEVEL */
/* ========================= */

function showNextLevel(level) {

    document
        .getElementById("level" + level)
        .classList.add("hidden");


    let nextLevel =
        level + 1;


    currentLevel =
        nextLevel;


    document
        .getElementById(
            "level" + nextLevel
        )
        .classList.remove("hidden");


    document
        .getElementById("levelNumber")
        .textContent =
        nextLevel;

}



/* ========================= */
/* SUCCESS */
/* ========================= */

function showSuccess() {

    clearInterval(timerInterval);


    document
        .getElementById("gameScreen")
        .classList.remove("active");


    document
        .getElementById("successScreen")
        .classList.add("active");


    document
        .getElementById("finalScore")
        .textContent =
        score;

}



/* ========================= */
/* GAME OVER */
/* ========================= */

function gameOver() {

    document
        .getElementById("gameScreen")
        .classList.remove("active");


    document
        .getElementById("gameOverScreen")
        .classList.add("active");


    document
        .getElementById("gameOverScore")
        .textContent =
        score;

}