const tiles = document.getElementsByClassName("tile");
const results = document.getElementById("results");

const red = document.getElementById("red");
let redScore = 0;
const blue = document.getElementById("blue");
let blueScore = 0;
const draw = document.getElementById("tie");
let ties = 0;
let winner = false;

let turn = 0; 
// Red's Turn = 0 
//  Blue's Turn = 1

let tileColor = 
[   0, 0, 0,
    0, 0, 0,
    0, 0, 0   ];

let winningPatterns = [
    [0, 1, 2], // top row
    [3, 4, 5], // middle row
    [6, 7, 8], // bottom row

    [0, 3, 6], // left column
    [1, 4, 7], // middle column
    [2, 5, 8], // right column

    [0, 4, 8], // diagonal
    [2, 4, 6]  // diagonal
];
for (let i = 0; i < tiles.length; i++) {
    tiles[i].addEventListener("click", () => {

        if (turn == 0) {
            tiles[i].style.backgroundColor = "red";
            tileColor[i] = "red";
            turn = 1;
        } else {
            tiles[i].style.backgroundColor = "blue";
            tileColor[i] = "blue";
            turn = 0;
        }

        tiles[i].disabled = true;

        console.log(tileColor);
        checkForWinner();
    });
}
function checkForWinner() {
    for (let i = 0; i < winningPatterns.length; i++){
        if (tileColor[winningPatterns[i][0]] == "red" && tileColor[winningPatterns[i][1]] == "red" && tileColor[winningPatterns[i][2]] == "red" ){
            for (let tile of tiles) {
                tile.disabled = true;
            }
            console.log("Red");                        
            redScore++;
            red.textContent = redScore;
            results.textContent = "Red Wins";
            results.style.display = "block";
            winner = true;
        }  else 
        if (tileColor[winningPatterns[i][0]] == "blue" && tileColor[winningPatterns[i][1]] == "blue" && tileColor[winningPatterns[i][2]] == "blue" ){
            for (let tile of tiles) {
                tile.disabled = true;
            }
            console.log("Blue");                        
            blueScore++;
            blue.textContent = blueScore;
            results.textContent = "Blue Wins";
            results.style.display = "block";
            winner = true;
        }
    }
    if (!tileColor.includes(0) && winner == false ) {
        console.log("Draw");                        
        ties++;
        draw.textContent = ties;
        results.textContent = "It's a Tie";
        results.style.display = "block";
    }
}

function reset() {
    for (let tile of tiles) {
        tile.style.backgroundColor = "rgb(66, 66, 66)";
        tile.disabled = false;
    }

    tileColor = [
        0, 0, 0,
        0, 0, 0,
        0, 0, 0
    ];

    turn = 0;

    results.style.display = "none";

    winner = false;


}