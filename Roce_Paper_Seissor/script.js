
// Get HTML Elements

const userScoreElement = document.getElementById("userScore");
const computerScoreElement = document.getElementById("computerScore");

const choiceButtons = document.querySelectorAll(".choice-btn");

const userEmoji = document.getElementById("userEmoji");
const computerEmoji = document.getElementById("computerEmoji");

const resultElement = document.getElementById("result");
const resultDescription = document.getElementById("resultDescription");
const choiceDetails = document.getElementById("choiceDetails");

const resetButton = document.getElementById("resetButton");

// Game Variables

let userScore = 0;
let computerScore = 0;

const choices = ["rock", "paper", "scissors"];

const emojis = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

// Play Game

function playGame(userChoice) {

    // Computer chooses randomly
    const randomIndex = Math.floor(Math.random() * choices.length);

    const computerChoice = choices[randomIndex];

    // Display selected choices
    userEmoji.textContent = emojis[userChoice];
    computerEmoji.textContent = emojis[computerChoice];

    choiceDetails.textContent =
        `Your choice: ${userChoice.toUpperCase()} | Computer: ${computerChoice.toUpperCase()}`;

    // Check Winner
    if (userChoice === computerChoice) {

        resultElement.textContent = "IT'S A DRAW!";
        resultDescription.textContent = "Both players chose the same move.";

        resultElement.className = "result-draw";

    }

    else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {

        userScore++;

        resultElement.textContent = "YOU WIN! 🎉";
        resultDescription.textContent = "Amazing move! You defeated the computer.";

        resultElement.className = "result-win";

    }

    else {

        computerScore++;

        resultElement.textContent = "YOU LOSE!";
        resultDescription.textContent = "Computer wins this round. Try again!";

        resultElement.className = "result-lose";

    }

    // Update Score
    updateScore();

}

// Update Score

function updateScore() {

    userScoreElement.textContent = userScore;

    computerScoreElement.textContent = computerScore;

}

// Reset Game

function resetGame() {

    userScore = 0;
    computerScore = 0;

    updateScore();

    userEmoji.textContent = "❔";
    computerEmoji.textContent = "❔";

    resultElement.textContent = "READY?";
    resultElement.className = "";

    resultDescription.textContent = "Choose your move to start!";

    choiceDetails.textContent = "Your choice: - | Computer: -";

}

// Add Click Events

choiceButtons.forEach(button => {

    button.addEventListener("click", function() {

        const userChoice = button.dataset.choice;

        playGame(userChoice);

    });

});

// Reset Button Event

resetButton.addEventListener("click", resetGame);

console.log("Rock Paper Scissors Game Connected!");
