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
//startUpGame();
function startUpGame() {
    holes.forEach(hole => {
        let row = parseInt(hole.dataset.row);
        let col = parseInt(hole.dataset.col);

        if (pegBoard[row][col] === 1) {
            hole.classList.add("peg");
        }
    });
}


// function moveIsValid(i, j, targetI,targetJ){
//     i ,j=0,0
//     holes.forEach(hole.addEventListener("click", event => {
//         i = hole.dataset.row;
//         j = hole.dataset.col;
//         console.log(i, j);
//     }))

// }

function playGame(){
    
}
