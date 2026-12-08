
/* =================================
   STUDYPLAN - MODULE SEARCH & FILTER
================================= */

// Find module elements
const moduleSearch = document.getElementById("moduleSearch");
const moduleFilter = document.getElementById("moduleFilter");
const moduleCards = document.querySelectorAll(".module-card");

// Search and filter modules
if (moduleSearch && moduleFilter && moduleCards.length > 0) {

    function filterModules() {

        const searchTerm = moduleSearch.value.toLowerCase().trim();
        const selectedStatus = moduleFilter.value;

        moduleCards.forEach(function (card) {

            const moduleName = card.textContent.toLowerCase();
            const moduleStatus = card.dataset.status;

            const matchesSearch = moduleName.includes(searchTerm);

            const matchesStatus =
                selectedStatus === "all" ||
                moduleStatus === selectedStatus;

            if (matchesSearch && matchesStatus) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });
    }

    moduleSearch.addEventListener("input", filterModules);
    moduleFilter.addEventListener("change", filterModules);

}


/* =================================
   STUDYPLAN - POMODORO TIMER
================================= */

// Find timer elements
const timerDisplay = document.getElementById("timerDisplay");
const startTimer = document.getElementById("startTimer");
const pauseTimer = document.getElementById("pauseTimer");
const resetTimer = document.getElementById("resetTimer");
const timerMessage = document.getElementById("timerMessage");

// Set timer duration
let timeLeft = 25 * 60;
let timerInterval = null;

// Load saved study information
let completedSessions =
    Number(localStorage.getItem("completedSessions")) || 0;

let totalStudyMinutes =
    Number(localStorage.getItem("totalStudyMinutes")) || 0;


// Display the timer
function updateTimerDisplay() {

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}


// Timer functionality
if (timerDisplay && startTimer && pauseTimer && resetTimer) {

    updateTimerDisplay();

    // START
    startTimer.addEventListener("click", function () {

        if (timerInterval !== null) {
            return;
        }

        if (timeLeft === 0) {
            timerMessage.textContent =
                "Timer finished! Reset to start again. 🎉";
            return;
        }

        timerMessage.textContent =
            "Stay focused! You've got this. 💪";

        timerInterval = setInterval(function () {

            timeLeft--;

            updateTimerDisplay();

            if (timeLeft <= 0) {

                clearInterval(timerInterval);
                timerInterval = null;

                // Record completed session
                completedSessions++;
                totalStudyMinutes += 25;

                // Save progress
                localStorage.setItem(
                    "completedSessions",
                    completedSessions
                );

                localStorage.setItem(
                    "totalStudyMinutes",
                    totalStudyMinutes
                );

                timerMessage.textContent =
                    "Session complete! Great work! 🎉";
            }

        }, 1000);

    });


    // PAUSE
    pauseTimer.addEventListener("click", function () {

        clearInterval(timerInterval);
        timerInterval = null;

        timerMessage.textContent =
            "Timer paused. Take a breath. 🌱";

    });


    // RESET
    resetTimer.addEventListener("click", function () {

        clearInterval(timerInterval);
        timerInterval = null;

        timeLeft = 25 * 60;

        updateTimerDisplay();

        timerMessage.textContent =
            "Time to focus! 🎯";

    });

}

// ===================================
// STUDYPLAN - SELF TEST
// QUICK PRACTICE
// ===================================

const checkAnswerButton = document.getElementById("checkAnswer");
const answerFeedback = document.getElementById("answerFeedback");

if (checkAnswerButton && answerFeedback) {

    checkAnswerButton.addEventListener("click", function () {

        // Get the selected answer
        const selectedAnswer = document.querySelector(
            'input[name="answer"]:checked'
        );

        // Check if the student selected an answer
        if (!selectedAnswer) {
            answerFeedback.textContent = "Please select an answer first. 🌱";
            return;
        }

        // Check whether the answer is correct
        if (selectedAnswer.value === "A") {
            answerFeedback.textContent =
                "Correct! 🎉 A variable stores data that a program can use.";
        } else {
            answerFeedback.textContent =
                "Not quite! Try again. A variable is used to store data. 💡";
        }

    });

    

}

function Schedule() {

    return (
        <main className="main-content">

            {/* PAGE HEADER */}
            <header className="page-header">

                <div>
                    <p className="eyebrow">
                        PLAN WITH PURPOSE
                    </p>

                    <h1>My Schedule 📅</h1>

                    <p>
                        Organise your time. Make room for progress.
                    </p>
                </div>

                <div className="profile">
                    <div className="profile-avatar">S</div>
                    <span>Student</span>
                </div>

            </header>


            {/* WELCOME BANNER */}
            <section className="schedule-banner">

                <div>
                    <span className="schedule-tag">
                        YOUR TIME, YOUR GOALS
                    </span>

                    <h2>
                        A little planning goes a long way.
                    </h2>

                    <p>
                        Stay on top of your classes, study sessions
                        and upcoming assessments.
                    </p>
                </div>

                <div className="schedule-banner-icon">
                    🗓️
                </div>

            </section>

        </main>
    );

}

export default Schedule;
