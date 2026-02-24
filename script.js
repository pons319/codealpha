const flashcards = [
    { question: "What is HTML?", answer: "HTML is used to structure web pages." },
    { question: "What is CSS?", answer: "CSS is used to style web pages." },
    { question: "What is JavaScript?", answer: "JavaScript adds interactivity." },
    { question: "What is GitHub?", answer: "GitHub is used to store and manage code." }
];

let currentIndex = 0;

function loadCard() {
    document.getElementById("question").innerText =
        flashcards[currentIndex].question;

    document.getElementById("answer").innerText =
        flashcards[currentIndex].answer;

    document.getElementById("answer").classList.add("hidden");
}

function showAnswer() {
    document.getElementById("answer").classList.remove("hidden");
}

function nextCard() {
    currentIndex = (currentIndex + 1) % flashcards.length;
    loadCard();
}

function prevCard() {
    currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
    loadCard();
}

loadCard();