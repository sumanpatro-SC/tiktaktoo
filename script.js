const board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const messageElement = document.getElementById('message');
const resetButton = document.getElementById('reset');
const boardElement = document.getElementById('board');

function renderBoard() {
    boardElement.innerHTML = '';
    board.forEach((cell, index) => {
        const cellElement = document.createElement('div');
        cellElement.classList.add('w-20', 'h-20', 'bg-yellow-200', 'border-2', 'border-yellow-400', 'flex', 'items-center', 'justify-center', 'text-3xl', 'font-bold', 'cursor-pointer', 'hover:bg-yellow-300', 'transition', 'duration-200', 'rounded');
        if (cell === 'X') {
            cellElement.classList.add('text-red-600');
        } else if (cell === 'O') {
            cellElement.classList.add('text-blue-600');
        }
        cellElement.textContent = cell;
        cellElement.addEventListener('click', () => handleCellClick(index));
        boardElement.appendChild(cellElement);
    });
}

function handleCellClick(index) {
    if (board[index] !== '' || !gameActive) return;
    board[index] = currentPlayer;
    renderBoard();
    checkResult();
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}

function checkResult() {
    let roundWon = false;
    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        messageElement.textContent = `Player ${currentPlayer} wins!`;
        gameActive = false;
        return;
    }

    if (!board.includes('')) {
        messageElement.textContent = 'Draw!';
        gameActive = false;
        return;
    }

    messageElement.textContent = `Player ${currentPlayer}'s turn`;
}

function resetGame() {
    board.fill('');
    currentPlayer = 'X';
    gameActive = true;
    messageElement.textContent = `Player ${currentPlayer}'s turn`;
    renderBoard();
}

resetButton.addEventListener('click', resetGame);

// Initialize
renderBoard();
messageElement.textContent = `Player ${currentPlayer}'s turn`;

// Register service worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => console.log('SW registered'))
            .catch(error => console.log('SW registration failed'));
    });
}