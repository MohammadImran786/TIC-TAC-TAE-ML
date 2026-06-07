const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector("#status");
const resetBtn = document.querySelector("#resetBtn");

let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

function checkWinner() {

    for(let pattern of winPatterns){

        const [a,b,c] = pattern;

        if(
            cells[a].textContent !== "" &&
            cells[a].textContent === cells[b].textContent &&
            cells[b].textContent === cells[c].textContent
        ){
            statusText.textContent =
                `Player ${cells[a].textContent} Wins!`;

            gameActive = false;
            return;
        }
    }

    let draw = true;

    cells.forEach(cell => {
        if(cell.textContent === ""){
            draw = false;
        }
    });

    if(draw){
        statusText.textContent = "Match Tied!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer} Turn`;
}

cells.forEach(cell => {

    cell.addEventListener("click", () => {

        if(!gameActive){
            return;
        }

        if(cell.textContent !== ""){
            return;
        }

        cell.textContent = currentPlayer;

        checkWinner();

    });

});

resetBtn.addEventListener("click", () => {

    cells.forEach(cell => {
        cell.textContent = "";
    });

    currentPlayer = "X";
    gameActive = true;

    statusText.textContent = "Player X Turn";

});