let pegBoard = [
  [null, null, 1, 1, 1, null, null],
  [null, null, 1, 1, 1, null, null],
  [1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 0, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1],
  [null, null, 1, 1, 1, null, null],
  [null, null, 1, 1, 1, null, null],
];
const holes = document.querySelectorAll(".hole");
const board = document.getElementById("board");
var result = document.querySelector(".result");
var tscore = document.querySelector(".t-score");
var compliment = document.querySelector(".compliment");
var pegrow,pegcol,hrow,hcol;
var score = 0;


function updateBoardState() {
  holes.forEach((hole) => {
    let row = parseInt(hole.dataset.row);
    let col = parseInt(hole.dataset.col);
    if (pegBoard[row][col] == 1) {
      hole.classList.add("peg");
      hole.classList.remove("hole");
    }
    if (pegBoard[row][col] == 0) {
      hole.classList.add("hole");
      hole.classList.remove("peg");
    }
  });
}

function playGame() {
  board.addEventListener("click", function (event) {
    if (event.target.classList.contains("peg")) {
      pegrow = parseInt(event.target.dataset.row);
      pegcol = parseInt(event.target.dataset.col);
      console.log(event.target.dataset.row)
    }

    if (event.target.classList.contains("hole")) {
      hrow = parseInt(event.target.dataset.row);
      hcol = parseInt(event.target.dataset.col);
      //upmove
      if ((pegrow > 1 && pegcol > 1 && pegcol < 5) || (pegrow > 3 && (pegcol < 2 || pegcol > 4))){
        if (hcol == pegcol && pegrow - hrow == 2 && pegBoard[(hrow+pegrow)/2][hcol] == 1){
          makeMove(pegrow,pegcol,hrow,hcol);
        }
      }
      //downmove
      if ((pegrow < 5 && pegcol > 1 && pegcol < 5) || (pegrow < 3 && (pegcol < 2 || pegcol > 4))){
        if (hcol == pegcol && hrow - pegrow == 2 && pegBoard[Math.floor((hrow+pegrow)/2)][hcol] == 1){
          makeMove(pegrow,pegcol,hrow,hcol);
        }
      }
      if ((pegcol > 1 && pegrow > 1 && pegrow < 5) || (pegcol > 3 && pegrow < 2 || pegrow > 4)){
        if (hrow == pegrow && Math.abs(hcol - pegcol) == 2 && pegBoard[hrow][Math.floor((hcol+pegcol)/2)] == 1){
          makeMove(pegrow,pegcol,hrow,hcol);
        }
      }
      if ((pegcol < 5 && pegrow > 1 && pegrow < 5) || (pegcol < 3 && pegrow < 2 || pegrow > 4)){
        if (hrow == pegrow && Math.abs(pegcol - hcol) == 2 && pegBoard[hrow][Math.floor((hcol+pegcol)/2)] == 1){
          makeMove(pegrow,pegcol,hrow,hcol);
        }
      }
    }

  });
}

function validMovesRemaining() {
  for (let i = 0; i < 7; i++) {
    for (let j = 0; j < 7; j++) {
      if (pegBoard[i][j] == 1) {
        //upmove
        if ((i > 1 && j > 1 && j < 5) || (i > 3 && j < 2 || j > 4)) {
          if (pegBoard[i - 1][j] == 1 && pegBoard[i - 2][j] == 0) {
            return true;
          }
        }
        //downmove
        if ((i < 5 && j > 1 && j < 5) || (i < 3 && j < 2 || j > 4)) {
          if (pegBoard[i + 1][j] == 1 && pegBoard[i + 2][j] == 0) {
            return true;
          }
        }
        // left move
        if ((j > 1 && i < 5 && i > 1) || (j > 3 && i < 2 || i > 4)) {
          if (pegBoard[i][j - 1] == 1 && pegBoard[i][j - 2] == 0) {
            return true;
          }
        }
        //right move
        if ((j < 5 && i > 1 && i < 5) || (j < 3 && j < 2 || j > 4)) {
          if (pegBoard[i][j + 1] == 1 && pegBoard[i][j + 2] == 0) {
            return true;
          }
        }
      }
    }
  }
  endGame();
}

function makeMove(rowi, coli, rowd, cold) {
  pegBoard[rowi][coli] = 0;
  console.log(pegBoard);
  let midrow = Math.floor((rowd + rowi) / 2);
  let midcol = Math.floor((cold + coli) / 2);
  pegBoard[midrow][midcol] = 0;
  pegBoard[rowd][cold] = 1;
  updateBoardState();
  validMovesRemaining();  
}


function endGame(){
  for(let i =0;i<7;i++){
    for (let j=0;j<7;j++){
      if(pegBoard[i][j]==1){
        score +=1;
      }
    }
  }
  if(score == 1){
    compliment.textContent = "You Won";
  }
  else if(score < 5){
    compliment.textContent = "You Are Clever";
  }
  else{
    compliment.textContent = "Nice Try";
  }
  
  setTimeout(()=>{ tscore.textContent = `Your Score :${score}`; result.style.display = "block"},500);
}
updateBoardState();
playGame();
