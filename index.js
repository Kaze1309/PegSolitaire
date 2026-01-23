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
updateBoard();
function updateBoard() {
  holes.forEach((hole) => {
    let row = parseInt(hole.dataset.row);
    let col = parseInt(hole.dataset.col);

    if (pegBoard[row][col] === 1) {
      hole.classList.add("peg");
    }
    
  });
}
function makeMove(i, j, targetI, targetJ) {
  //some move is allowed and performed
  pegBoard[i][j] = 0;
  pegboard[targetI][targetJ] = 1;

  let middlei = Math.floor((targetI - i) / 2);
  let middlej = Math.floor((targetj - j) / 2);

  pegboard[middlei][middlej] = 0;
  updateBoard();
}

//got the valid move logic and makeMove logic from mister Christopher Grate as this is my first program ya im brainrotten by 2025 so yeah was not able to figure it out
// but his solution seems quite neet and very obvious like really good
function validMove() {
  for (let i = 0; i < 7; i++) {
    for (let j = 0; j < 7; j++) {
      if (pegboard[i][j] == 1) {
        //upmove
        if ((i > 1 && j > 1 && j < 5) || (i > 3 && j < 2 && j > 4)) {
          if (pegBoard[i - 1][j] == 1 && pegboard[i - 2][j] == 0) {
            return true;
          }
        }
        //downmove
        if ((i < 5 && j > 1 && j < 5) || (i < 3 && j < 2 && j > 4)) {
          if (pegBoard[i + 1][j] == 1 && pegBoard[i + 2][j] == 0) {
            return true;
          }
        }
        // left move
        if ((j > 1 && i < 5 && i > 1) || (j > 3 && i < 2 && i > 4)) {
          if (pegBoard[i][j - 1] == 1 && pegboard[i][j - 2] == 0) {
            return true;
          }
        }
        //right move
        if ((j < 5 && i > 1 && i < 5) || (j < 3 && j < 2 && j > 4)) {
          if (pegBoard[i][j + 1] == 1 && pegBoard[i][j + 2] == 0) {
            return true;
          }
        }
      }
    }
  }
  return false;
}

function playGame(){

}