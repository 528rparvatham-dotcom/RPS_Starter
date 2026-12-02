let playerName = prompt("What is your name?")

if(playerName === "" || playerName === null){
    playerName = "Mr Anonymous";
}

document.getElementById('greeting').textContent = "Welcome, " + playerName + "!"
document.getElementById('greeting').textContent =  playerName
//If you want player name to be styled, change to .innerhtml

