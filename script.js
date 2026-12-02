//get username to use in site
let playerName = prompt("What is your name?")

if(playerName === "" || playerName === null){
    playerName = "Mr Anonymous";
}

document.getElementById('greeting').textContent = "Welcome, " + playerName + "!"
document.getElementById('greeting').textContent =  playerName
//If you want player name to be styled, change to .innerhtml

//set scoring variables 
let playerWins = 0;
let computerWins = 0;

//function that plays the game
function playRound(playerChoice){
    console.log("Player has picked: "+ playerChoice)
}