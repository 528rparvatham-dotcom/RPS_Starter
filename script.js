// Get username to use in site
let playerName = prompt("What is your name?");

if (playerName === "" || playerName === null) {
    playerName = "Mr Anonymous";
}

document.getElementById('greeting').textContent = "Welcome, " + playerName + "!";
document.getElementById('playerLabel').textContent = playerName;

// Set scoring variables
let playerWins = 0;
let computerWins = 0;

// Connect the rest of the buttons from your original HTML
document.getElementById('paperBtn').addEventListener('click', function () {
    playRound('Paper');
});
document.getElementById('scissorsBtn').addEventListener('click', function () {
    playRound('Scissors');
});
document.getElementById('resetBtn').addEventListener('click', resetGame);

// Helper function to get a random computer choice
function getComputerChoice() {
    const choices = ['Rock', 'Paper', 'Scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Function that plays one round of the game
function playRound(playerChoice) {
    console.log("Player has picked: " + playerChoice);

    const computerChoice = getComputerChoice();
    console.log("Computer has picked: " + computerChoice);

    // Update the images on the cards (matches images/rock.svg, paper.svg, scissors.svg)
    document.getElementById('playerImg').src = "images/" + playerChoice.toLowerCase() + ".svg";
    document.getElementById('computerImg').src = "images/" + computerChoice.toLowerCase() + ".svg";

    // Decide who won the round
    const resultText = document.getElementById('roundResult');

    if (playerChoice === computerChoice) {
        resultText.textContent = "It's a tie! Both picked " + playerChoice + ".";
        resultText.style.color = "var(--text-color)";
    } else if (
        (playerChoice === 'Rock' && computerChoice === 'Scissors') ||
        (playerChoice === 'Paper' && computerChoice === 'Rock') ||
        (playerChoice === 'Scissors' && computerChoice === 'Paper')
    ) {
        playerWins++;
        document.getElementById('playerScore').textContent = playerWins;
        resultText.textContent = "You win! " + playerChoice + " beats " + computerChoice + ".";
        resultText.style.color = "var(--win-color)";
    } else {
        computerWins++;
        document.getElementById('computerScore').textContent = computerWins;
        resultText.textContent = "Computer wins! " + computerChoice + " beats " + playerChoice + ".";
        resultText.style.color = "var(--lose-color)";
    }

    // Check if someone reached 2 wins (Best of 3)
    checkWinner();
}

function checkWinner() {
    if (playerWins === 2 || computerWins === 2) {
        // Hide choice buttons and show the win banner
        document.getElementById('choiceButtons').classList.add('d-none');
        document.getElementById('winBanner').classList.remove('d-none');

        const winMessage = document.getElementById('winMessage');
        if (playerWins === 2) {
            winMessage.textContent = playerName + " wins the series!";
            winMessage.style.color = "var(--win-color)";
        } else {
            winMessage.textContent = "Computer wins the series!";
            winMessage.style.color = "var(--lose-color)";
        }
    }
}

function resetGame() {
    playerWins = 0;
    computerWins = 0;

    document.getElementById('playerScore').textContent = 0;
    document.getElementById('computerScore').textContent = 0;

    document.getElementById('playerImg').src = "images/mystery.svg";
    document.getElementById('computerImg').src = "images/mystery.svg";

    const resultText = document.getElementById('roundResult');
    resultText.textContent = "Pick rock, paper or scissors to start.";
    resultText.style.color = "var(--text-color)";

    document.getElementById('winBanner').classList.add('d-none');
    document.getElementById('choiceButtons').classList.remove('d-none');
}