const boardElement = document.getElementById("board");
const statusText = document.getElementById("status");
const modeSelect = document.getElementById("mode");
const resetBtn = document.getElementById("resetBtn");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let scoreX = 0;
let scoreO = 0;

const winningConditions = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

function createBoard() {
    boardElement.innerHTML = "";
    board.forEach((cell, index) => {
        const div = document.createElement("div");
        div.classList.add("cell");
        div.dataset.index = index;
        div.innerText = cell;
        div.addEventListener("click", handleCellClick);
        boardElement.appendChild(div);
    });
}

function handleCellClick(e) {
    const index = e.target.dataset.index;
    if (board[index] !== "" || !gameActive) return;

    makeMove(index, currentPlayer);

    if (modeSelect.value === "ai" && gameActive && currentPlayer === "O") {
        setTimeout(aiMove, 400);
    }
}

function makeMove(index, player) {
    board[index] = player;
    createBoard();
    checkWinner();
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    if (gameActive)
        statusText.innerText = `Player ${currentPlayer}'s Turn`;
}

function checkWinner() {
    for (let condition of winningConditions) {
        const [a,b,c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            statusText.innerText = `🎉 Player ${board[a]} Wins!`;
            gameActive = false;
            updateScore(board[a]);
            return;
        }
    }

    if (!board.includes("")) {
        statusText.innerText = "It's a Draw!";
        gameActive = false;
    }
}

function updateScore(player) {
    if (player === "X") {
        scoreX++;
        document.getElementById("scoreX").innerText = scoreX;
    } else {
        scoreO++;
        document.getElementById("scoreO").innerText = scoreO;
    }
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    statusText.innerText = "Player X's Turn";
    createBoard();
}

resetBtn.addEventListener("click", resetGame);

/* ===== AI using Minimax ===== */

function aiMove() {
    let bestScore = -Infinity;
    let move;

    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = "O";
            let score = minimax(board, 0, false);
            board[i] = "";
            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }

    makeMove(move, "O");
}

function minimax(newBoard, depth, isMaximizing) {
    const result = evaluateBoard();
    if (result !== null) return result;

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (newBoard[i] === "") {
                newBoard[i] = "O";
                let score = minimax(newBoard, depth + 1, false);
                newBoard[i] = "";
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (newBoard[i] === "") {
                newBoard[i] = "X";
                let score = minimax(newBoard, depth + 1, true);
                newBoard[i] = "";
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

function evaluateBoard() {
    for (let condition of winningConditions) {
        const [a,b,c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a] === "O" ? 10 : -10;
        }
    }
    if (!board.includes("")) return 0;
    return null;
}

createBoard();