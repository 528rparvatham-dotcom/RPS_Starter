// Get username to use in site
let playerName = prompt("What is your manager name?");

if (playerName === "" || playerName === null) {
    playerName = "Player";
}

document.getElementById('greeting').textContent = "Welcome, Manager " + playerName + "!";
document.getElementById('playerLabel').textContent = playerName;

// Set scoring variables
let playerWins = 0;
let computerWins = 0;

// Exact image path for each club (matches your images/ folder)
const clubImages = {
    Chelsea: "images/Chelsea.png",
    Liverpool: "images/Liverpool.jpeg",
    Arsenal: "images/Arsenal.png"
};

// Helper function to get a random computer club
function getComputerChoice() {
    const clubs = ['Chelsea', 'Liverpool', 'Arsenal'];
    const randomIndex = Math.floor(Math.random() * clubs.length);
    return clubs[randomIndex];
}

// Function that plays one round of the game
function playRound(playerChoice) {
    const computerChoice = getComputerChoice();

    // Update the crests on the cards
    document.getElementById('playerImg').src = clubImages[playerChoice];
    document.getElementById('computerImg').src = clubImages[computerChoice];

    // Decide who won the round (Chelsea beats Arsenal, Arsenal beats Liverpool, Liverpool beats Chelsea)
    const resultText = document.getElementById('roundResult');

    if (playerChoice === computerChoice) {
        resultText.textContent = "Draw! " + playerName + " picked " + playerChoice + " and Computer picked " + computerChoice + ".";
        resultText.style.color = "var(--text-color)";
    } else if (
        (playerChoice === 'Chelsea' && computerChoice === 'Arsenal') ||
        (playerChoice === 'Arsenal' && computerChoice === 'Liverpool') ||
        (playerChoice === 'Liverpool' && computerChoice === 'Chelsea')
    ) {
        playerWins++;
        document.getElementById('playerScore').textContent = playerWins;
        resultText.textContent = "GOAL! " + playerName + "'s " + playerChoice + " defeats Computer's " + computerChoice + "!";
        resultText.style.color = "var(--win-color)";
    } else {
        computerWins++;
        document.getElementById('computerScore').textContent = computerWins;
        resultText.textContent = "Conceded! Computer's " + computerChoice + " defeats " + playerName + "'s " + playerChoice + ".";
        resultText.style.color = "var(--lose-color)";
    }

    checkWinner();
}

function checkWinner() {
    if (playerWins === 2 || computerWins === 2) {
        document.getElementById('choiceButtons').classList.add('d-none');
        document.getElementById('winBanner').classList.remove('d-none');
        document.body.classList.add('series-over');

        const winMessage = document.getElementById('winMessage');
        if (playerWins === 2) {
            winMessage.textContent = "🏆 Full Time! " + playerName + " wins the series!";
            winMessage.style.color = "var(--win-color)";
            triggerGoalVideo("YOU WON!", false);
        } else {
            winMessage.textContent = "Full Time! Computer wins the series!";
            winMessage.style.color = "var(--lose-color)";
            triggerGoalVideo("COMPUTER WON!", true);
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
    resultText.textContent = "Pick Chelsea, Liverpool, or Arsenal to start.";
    resultText.style.color = "var(--text-color)";

    document.body.classList.remove('series-over');
    document.getElementById('winBanner').classList.add('d-none');
    document.getElementById('choiceButtons').classList.remove('d-none');
}

// Broadcast celebration overlay logic
const goalOverlay = document.getElementById('goalOverlay');

function triggerGoalVideo(scorerText, isComputerWin) {
    document.getElementById('videoGoalText').textContent = scorerText;
    goalOverlay.classList.toggle('computer-win', isComputerWin);
    goalOverlay.classList.remove('d-none');

    // Automatically close the celebration after 3 seconds
    setTimeout(function() {
        goalOverlay.classList.add('d-none');
    }, 3000);
}

// Rules pop-up logic
const rulesOverlay = document.getElementById('rulesOverlay');

function openRules() {
    rulesOverlay.classList.remove('d-none');
}

function closeRules() {
    rulesOverlay.classList.add('d-none');
}