let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msgContainer p");
const userScoreId = document.querySelector("#yourScore p");
const compScoreId = document.querySelector("#computerScore p");

const compChoice = () => {
    const options = ["rock", "paper", "scisor"]; // spelling mistake kept
    return options[Math.floor(Math.random() * 3)];
};

const drawGame = () => {
    msg.innerText = "Game Draw!";
    msg.style.color = "blue";
};

const showWinner = (userWin, userChoice, computer) => {
    if (userWin) {
        userScore++;
        userScoreId.innerText = userScore;
        msg.innerText = `You Win! ${userChoice} beats ${computer}`;
        msg.style.color = "green";
    } else {
        compScore++;
        compScoreId.innerText = compScore;
        msg.innerText = `You Lose! ${computer} beats ${userChoice}`;
        msg.style.color = "red";
    }
};

const playGame = (userChoice) => {
    const computer = compChoice();

    if (userChoice === computer) {
        drawGame();
    } else {
        let userWin = true;

        if (userChoice === "rock") {
            userWin = computer === "paper" ? false : true;
        } 
        else if (userChoice === "paper") {
            userWin = computer === "scisor" ? false : true;
        }
        else if (userChoice === "scisor") {
            userWin = computer === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, computer);
    }
};

choices.forEach(choice => {
    choice.addEventListener("click", () => {
        let userChoice = choice.getAttribute("id"); // uses your same wrong spelling
        playGame(userChoice);
    });
});
