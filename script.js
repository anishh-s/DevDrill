


document.addEventListener("DOMContentLoaded", () => {
    // Animated Page Transitions
    document.body.style.opacity = 0;
    document.body.style.transition = "opacity 0.5s ease-in-out";
    setTimeout(() => {
        document.body.style.opacity = 1;
    }, 200);

    // Dark Mode Toggle (Fixed)
    const darkModeToggle = document.getElementById("darkModeToggle");
    const htmlElement = document.documentElement;

    function applyDarkMode(savedMode) {
        if (savedMode === "true") {
            htmlElement.classList.add("dark");
        } else {
            htmlElement.classList.remove("dark");
        }
    }

    let savedDarkMode = localStorage.getItem("darkMode");
    applyDarkMode(savedDarkMode);

    if (darkModeToggle) {
        darkModeToggle.addEventListener("click", () => {
            let isDark = htmlElement.classList.toggle("dark");
            localStorage.setItem("darkMode", isDark);
        });
    }

    // Fetch Dynamic Problem of the Day
    fetch("problems.json")
        .then(response => response.json())
        .then(data => {
            let randomProblem = data[Math.floor(Math.random() * data.length)];
            document.getElementById("problem-title").innerText = randomProblem.title;
            document.getElementById("problem-difficulty").innerText = randomProblem.difficulty;
            document.getElementById("problem-description").innerText = randomProblem.description;
        });

    // Countdown Timer for Challenges
    let timeLeft = 900; // 15 minutes
    let timer = setInterval(() => {
        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;
        document.getElementById("timer").innerText = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            alert("Time's up! Submit your solution.");
        }
        timeLeft--;
    }, 1000);

    // Streak Tracking System
    let streak = localStorage.getItem("streak") || 0;
    document.getElementById("streak-count").innerText = `Current Streak: ${streak} Days`;

    document.getElementById("increase-streak").addEventListener("click", () => {
        streak++;
        localStorage.setItem("streak", streak);
        document.getElementById("streak-count").innerText = `Current Streak: ${streak} Days`;
    });

    // AI Recommendations Based on User Preferences
    let preferredTopic = localStorage.getItem("preferredTopic") || "Arrays";
    document.getElementById("recommended-topic").innerText = `Today's Focus: ${preferredTopic}`;

    document.getElementById("save-preference").addEventListener("click", () => {
        let selectedTopic = document.getElementById("topic-select").value;
        localStorage.setItem("preferredTopic", selectedTopic);
        document.getElementById("recommended-topic").innerText = `Today's Focus: ${selectedTopic}`;
    });

    // 7️⃣ Typewriter Effect for Motivational Quotes
    const quotes = [
        "Push yourself, because no one else will do it for you.",
        "The best way to predict the future is to create it.",
        "Don't stop when you're tired, stop when you're done."
    ];
    let index = 0;
    let text = quotes[Math.floor(Math.random() * quotes.length)];
    let quoteElement = document.getElementById("quote-display");

    function typeEffect() {
        if (index < text.length) {
            quoteElement.innerText += text[index];
            index++;
            setTimeout(typeEffect, 100);
        }
    }
    typeEffect();
});








