
 (() => {
    const cells = document.querySelectorAll('button.cell');
    const status = document.getElementById('status');
    const resetBtn = document.getElementById('resetBtn');

    let board = Array(9).fill('');
    let currentPlayer = 'X';
    let gameActive = true;

    const winningCombinations = [
      [0,1,2], [3,4,5], [6,7,8],  
      [0,3,6], [1,4,7], [2,5,8],  
      [0,4,8], [2,4,6]            
    ];

    function handleCellClick(e) {
      const index = e.target.getAttribute('data-index');
      if (board[index] !== '' || !gameActive) return;

      board[index] = currentPlayer;
      e.target.textContent = currentPlayer;
      e.target.disabled = true;

      if (checkWin()) {
        status.textContent = `Player ${currentPlayer} wins! `;
        gameActive = false;
        disableAllCells();
      } else if (board.every(cell => cell !== '')) {
        status.textContent = `It's a draw! `;
        gameActive = false;
      } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        status.textContent = `Player ${currentPlayer}'s turn`;
      }
    }

    function checkWin() {
      return winningCombinations.some(comb => {
        return comb.every(idx => board[idx] === currentPlayer);
      });
    }

    function disableAllCells() {
      cells.forEach(cell => cell.disabled = true);
    }

    function resetGame() {
      board.fill('');
      currentPlayer = 'X';
      gameActive = true;
      status.textContent = `Player ${currentPlayer}'s turn`;
      cells.forEach(cell => {
        cell.textContent = '';
        cell.disabled = false;
      });
    }

    cells.forEach(cell => cell.addEventListener('click', handleCellClick));
    resetBtn.addEventListener('click', resetGame);
  })();
 