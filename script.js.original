// ゲームの状態を管理する変数
let board = [];
let score = 0;
let gameOver = false;
let gameWon = false;

// ゲームボードのサイズ
const BOARD_SIZE = 7;

// ゲームを初期化する関数
function initGame() {
    // ゲームボードを初期化
    board = Array(BOARD_SIZE).fill().map(() => Array(BOARD_SIZE).fill(0));

    // スコアを初期化
    score = 0;

    // ゲームオーバー状態を初期化
    gameOver = false;
    gameWon = false;

    // スコアを表示
    document.querySelector('.score').textContent = score;

    // ゲームボードを描画
    renderBoard();

    // ランダムな位置に2を追加
    addRandomTile();
    addRandomTile();
}

// ゲームボードを描画する関数
function renderBoard() {
    const gameBoard = document.querySelector('.game-board');
    gameBoard.innerHTML = '';

    // グリッドセルを追加
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            const cell = document.createElement('div');
            cell.className = 'grid-cell';
            cell.style.left = `${j * 20}%`;
            cell.style.top = `${i * 20}%`;
            gameBoard.appendChild(cell);
        }
    }

    // タイルを追加
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j] !== 0) {
                const tile = document.createElement('div');
                tile.className = `tile tile-${board[i][j]}`;
                tile.textContent = board[i][j];
                tile.style.left = `${j * 20}%`;
                tile.style.top = `${i * 20}%`;
                gameBoard.appendChild(tile);
            }
        }
    }
}

// ランダムな位置にタイルを追加する関数
function addRandomTile() {
    const emptyCells = [];

    // 空のセルを検索
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j] === 0) {
                emptyCells.push({ row: i, col: j });
            }
        }
    }

    if (emptyCells.length > 0) {
        // ランダムなセルを選択
        const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];

        // 2または4をランダムに選択
        const value = Math.random() < 0.9 ? 2 : 4;

        // セルにタイルを追加
        board[randomCell.row][randomCell.col] = value;
    }
}

// タイルを移動させる関数
function moveTiles(direction) {
    if (gameOver) return;

    // 移動前のボードの状態を保存
    const originalBoard = JSON.parse(JSON.stringify(board));

    // 移動処理
    switch (direction) {
        case 'up':
            moveUp();
            break;
        case 'down':
            moveDown();
            break;
        case 'left':
            moveLeft();
            break;
        case 'right':
            moveRight();
            break;
    }

    // 移動があった場合
    if (JSON.stringify(originalBoard) !== JSON.stringify(board)) {
        // 新しいタイルを追加
        addRandomTile();

        // スコアを更新
        updateScore();

        // ゲームボードを再描画
        renderBoard();

        // ゲームオーバーをチェック
        checkGameOver();

        // 勝利条件をチェック
        checkWin();
    }
}

// 上に移動
function moveUp() {
    for (let j = 0; j < BOARD_SIZE; j++) {
        const column = [];
        for (let i = 0; i < BOARD_SIZE; i++) {
            if (board[i][j] !== 0) {
                column.push(board[i][j]);
            }
        }

        // 合体処理
        for (let i = 0; i < column.length - 1; i++) {
            if (column[i] === column[i + 1]) {
                column[i] *= 2;
                score += column[i];
                column.splice(i + 1, 1);
            }
        }

        // ボードに結果を戻す
        for (let i = 0; i < BOARD_SIZE; i++) {
            if (i < column.length) {
                board[i][j] = column[i];
            } else {
                board[i][j] = 0;
            }
        }
    }
}

// 下に移動
function moveDown() {
    for (let j = 0; j < BOARD_SIZE; j++) {
        const column = [];
        for (let i = BOARD_SIZE - 1; i >= 0; i--) {
            if (board[i][j] !== 0) {
                column.push(board[i][j]);
            }
        }

        // 合体処理
        for (let i = 0; i < column.length - 1; i++) {
            if (column[i] === column[i + 1]) {
                column[i] *= 2;
                score += column[i];
                column.splice(i + 1, 1);
            }
        }

        // ボードに結果を戻す
        for (let i = BOARD_SIZE - 1; i >= 0; i--) {
            if (BOARD_SIZE - 1 - i < column.length) {
                board[i][j] = column[BOARD_SIZE - 1 - i];
            } else {
                board[i][j] = 0;
            }
        }
    }
}

// 左に移動
function moveLeft() {
    for (let i = 0; i < BOARD_SIZE; i++) {
        const row = [];
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j] !== 0) {
                row.push(board[i][j]);
            }
        }

        // 合体処理
        for (let j = 0; j < row.length - 1; j++) {
            if (row[j] === row[j + 1]) {
                row[j] *= 2;
                score += row[j];
                row.splice(j + 1, 1);
            }
        }

        // ボードに結果を戻す
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (j < row.length) {
                board[i][j] = row[j];
            } else {
                board[i][j] = 0;
            }
        }
    }
}

// 右に移動
function moveRight() {
    for (let i = 0; i < BOARD_SIZE; i++) {
        const row = [];
        for (let j = BOARD_SIZE - 1; j >= 0; j--) {
            if (board[i][j] !== 0) {
                row.push(board[i][j]);
            }
        }

        // 合体処理
        for (let j = 0; j < row.length - 1; j++) {
            if (row[j] === row[j + 1]) {
                row[j] *= 2;
                score += row[j];
                row.splice(j + 1, 1);
            }
        }

        // ボードに結果を戻す
        for (let j = BOARD_SIZE - 1; j >= 0; j--) {
            if (BOARD_SIZE - 1 - j < row.length) {
                board[i][j] = row[BOARD_SIZE - 1 - j];
            } else {
                board[i][j] = 0;
            }
        }
    }
}

// スコアを更新する関数
function updateScore() {
    document.querySelector('.score').textContent = score;
}

// ゲームオーバーをチェックする関数
function checkGameOver() {
    // 空のセルがあるかチェック
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j] === 0) {
                return false;
            }
        }
    }

    // 隣接する同じ数字のタイルがあるかチェック
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            const current = board[i][j];
            if (
                (i < BOARD_SIZE - 1 && board[i + 1][j] === current) ||
                (j < BOARD_SIZE - 1 && board[i][j + 1] === current)
            ) {
                return false;
            }
        }
    }

    // ゲームオーバー
    gameOver = true;
    alert('Game Over!');
    return true;
}

// 勝利条件をチェックする関数
function checkWin() {
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j] === 2048) {
                gameWon = true;
                alert('Congratulations! You reached 2048!');
                return true;
            }
        }
    }
    return false;
}

// ゲームをリスタートする関数
function restartGame() {
    initGame();
}

// キーボードイベントを処理する関数
function handleKeyDown(event) {
    switch (event.key) {
        case 'ArrowUp':
            moveTiles('up');
            break;
        case 'ArrowDown':
            moveTiles('down');
            break;
        case 'ArrowLeft':
            moveTiles('left');
            break;
        case 'ArrowRight':
            moveTiles('right');
            break;
        default:
            break;
    }
}

// ゲームを初期化
initGame();

// キーボードイベントリスナーを追加
document.addEventListener('keydown', handleKeyDown);

// リスタートボタンのイベントリスナーを追加
document.querySelector('.restart-button').addEventListener('click', restartGame);