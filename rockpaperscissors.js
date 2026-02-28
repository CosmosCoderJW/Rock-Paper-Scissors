/*computers produces a random number, with three numbers corresponding to rock, paper scissors
if/else statement to return item
then control goes to player, who inputs their choice
computer reads user input and responds with best possible outcome if user hasn't won
new round starts when someone wins, up to five rounds
 */

function getComputerChoice()
{
    let result = "";
    let num = Math.floor(Math.random() * 3);
    if (num == 0) {result = "rock";}
    else if (num ==1) { result = "paper";}
    else {result ="scissors";}
    return result;
}

const btns = document.querySelector("#buttons");
btns.addEventListener("click", option);
let resultsDiv = document.querySelector("#results");
let humanScore = 0;
let computerScore = 0;
function option(e) {
    while(humanScore < 5 && computerScore <5) {
        let computerChoice = getComputerChoice();
    let humanChoice = e.target.getAttribute("id");
        return(playRound(humanChoice, computerChoice));
    }
    let winnerPara = document.createElement("p");

    if (humanScore == 5) {winnerPara.textContent="You won!";}
    else if (computerScore == 5) {winnerPara.textContent="You lost!";}
    resultsDiv.appendChild(winnerPara);

}

function playRound(humanChoice, computerChoice) {
    // const humanSelection = getHumanChoice();
    //const computerSelection = getComputerChoice();
    let choicePara = document.createElement("p");
    let humanChoicePara= "You chose " + humanChoice.toLowerCase() + "!";
    let computerChoicePara= "Computer chose " + computerChoice.toLowerCase() + "!";
    choicePara.textContent = humanChoicePara + "    " + computerChoicePara;
    resultsDiv.appendChild(choicePara);

    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();

    if ((humanChoice == "rock" && computerChoice == "scissors") ||
        (humanChoice == "paper" && computerChoice == "rock") ||
        (humanChoice == "scissors" && computerChoice == "paper")) {
        humanScore++;
    } else if ((humanChoice == "scissors" && computerChoice == "rock") ||
        (humanChoice == "rock" && computerChoice == "paper") ||
        (humanChoice == "paper" && computerChoice == "scissors")) {
        computerScore++;
    }
    let roundResult = document.createElement("p");
    roundResult.textContent = `Your score: ${humanScore};  Computer's score: ${computerScore}`;
    resultsDiv.appendChild(roundResult);
    return humanScore, computerScore, roundResult;
}








