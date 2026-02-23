class Game2048 {
    constructor() {
        this.board = [];
        this.score = 0;
        this.bestScore = parseInt(localStorage.getItem('bestScore2048')) || 0;
        this.gameOver = false;
        this.won = false;

        this.init();
        this.setupInput();
    }

    init() {
        this.board = Array(4).fill(null).map(() => Array(4).fill(0));
        this.score = 0;
        this.gameOver = false;
        this.won = false;

        this.addRandomTile();
        this.addRandomTile();

        this.render();
        this.updateScore();
        this.updateBestScore();
        this.hideGameOver();
    }

    setupInput() {
        document.addEventListener('keydown', (e) => {
            if (this.gameOver) return;

            switch (e.key) {
                case 'ArrowUp':
                    e.preventDefault();
                    this.move('up');
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    this.move('down');
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    this.move('left');
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.move('right');
                    break;
            }
        });

        let touchStartX, touchStartY;

        const gameBoard = document.getElementById('game-board');

        gameBoard.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }, { passive: true });

        gameBoard.addEventListener('touchend', (e) => {
            if (this.gameOver) return;

            const touchEndX = e.changedTouches[0].clientX;
            const touchEndY = e.changedTouches[0].clientY;

            const dx = touchEndX - touchStartX;
            const dy = touchEndY - touchStartY;

            const minSwipeDistance = 50;

            if (Math.abs(dx) > Math.abs(dy)) {
                if (Math.abs(dx) > minSwipeDistance) {
                    if (dx > 0) {
                        this.move('right');
                    } else {
                        this.move('left');
                    }
                }
            } else {
                if (Math.abs(dy) > minSwipeDistance) {
                    if (dy > 0) {
                        this.move('down');
                    } else {
                        this.move('up');
                    }
                }
            }
        }, { passive: true });
    }

    addRandomTile() {
        const emptyCells = [];

        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                if (this.board[i][j] === 0) {
                    emptyCells.push({ row: i, col: j });
                }
            }
        }

        if (emptyCells.length > 0) {
            const { row, col } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            this.board[row][col] = Math.random() < 0.9 ? 2 : 4;
        }
    }

    move(direction) {
        let moved = false;
        let mergedScore = 0;

        if (direction === 'left') {
            for (let i = 0; i < 4; i++) {
                const result = this.slideAndMerge(this.board[i].slice());
                if (result.moved) moved = true;
                mergedScore += result.score;
                this.board[i] = result.row;
            }
        } else if (direction === 'right') {
            for (let i = 0; i < 4; i++) {
                const result = this.slideAndMerge(this.board[i].slice().reverse());
                if (result.moved) moved = true;
                mergedScore += result.score;
                this.board[i] = result.row.reverse();
            }
        } else if (direction === 'up') {
            for (let j = 0; j < 4; j++) {
                const column = [];
                for (let i = 0; i < 4; i++) {
                    column.push(this.board[i][j]);
                }
                const result = this.slideAndMerge(column.slice());
                if (result.moved) moved = true;
                mergedScore += result.score;
                for (let i = 0; i < 4; i++) {
                    this.board[i][j] = result.row[i];
                }
            }
        } else if (direction === 'down') {
            for (let j = 0; j < 4; j++) {
                const column = [];
                for (let i = 0; i < 4; i++) {
                    column.push(this.board[i][j]);
                }
                const result = this.slideAndMerge(column.slice().reverse());
                if (result.moved) moved = true;
                mergedScore += result.score;
                for (let i = 0; i < 4; i++) {
                    this.board[3 - i][j] = result.row[i];
                }
            }
        }

        if (moved) {
            this.score += mergedScore;
            this.addRandomTile();
            this.render();

            if (this.checkWin()) {
                this.won = true;
                console.log('2048 achieved! Continuing...');
            }

            if (this.checkGameOver()) {
                this.gameOver = true;
                this.showGameOver();
            }

            this.updateScore();
            this.updateBestScore();
        }

        return moved;
    }

    slideAndMerge(row) {
        let result = [...row];
        let moved = false;
        let score = 0;
        let merged = [false, false, false, false];

        // First: move tiles to the left (remove zeros)
        let nonZero = [];
        for (let i = 0; i < 4; i++) {
            if (result[i] !== 0) {
                nonZero.push(result[i]);
            }
        }

        // Fill with zeros at the right
        while (nonZero.length < 4) {
            nonZero.push(0);
        }
        result = nonZero;

        // Second: merge adjacent tiles
        for (let i = 0; i < 3; i++) {
            if (result[i] !== 0 && result[i] === result[i + 1] && !merged[i] && !merged[i + 1]) {
                result[i] *= 2;
                score += result[i];
                result[i + 1] = 0;
                merged[i] = true;
                merged[i + 1] = true;
                moved = true;

                if (result[i] === 2048) {
                    this.won = true;
                }
            }
        }

        // Third: move tiles to the left again (remove zeros)
        nonZero = [];
        for (let i = 0; i < 4; i++) {
            if (result[i] !== 0) {
                nonZero.push(result[i]);
            }
        }

        // Fill with zeros at the right
        while (nonZero.length < 4) {
            nonZero.push(0);
        }
        result = nonZero;

        // Check if board changed
        for (let i = 0; i < 4; i++) {
            if (row[i] !== result[i]) {
                moved = true;
                break;
            }
        }

        return { row: result, moved, score };
    }

    checkWin() {
        if (this.won) return false;

        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                if (this.board[i][j] === 2048) {
                    return true;
                }
            }
        }

        return false;
    }

    checkGameOver() {
        // Check for empty cells
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                if (this.board[i][j] === 0) {
                    return false;
                }
            }
        }

        // Check for possible merges
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                if (j < 3 && this.board[i][j] === this.board[i][j + 1]) {
                    return false;
                }
                if (i < 3 && this.board[i][j] === this.board[i + 1][j]) {
                    return false;
                }
            }
        }

        return true;
    }

    render() {
        const container = document.querySelector('.tile-container');
        container.innerHTML = '';

        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                const value = this.board[i][j];
                if (value !== 0) {
                    const tile = document.createElement('div');
                    tile.className = `tile tile-${value}`;
                    tile.setAttribute('data-row', i);
                    tile.setAttribute('data-col', j);

                    tile.textContent = value;
                    container.appendChild(tile);
                }
            }
        }
    }

    updateScore() {
        document.getElementById('score').textContent = this.score;
    }

    updateBestScore() {
        if (this.score > this.bestScore) {
            this.bestScore = this.score;
            localStorage.setItem('bestScore2048', this.bestScore);
        }
        document.getElementById('best-score').textContent = this.bestScore;
    }

    showGameOver() {
        document.getElementById('game-over').style.display = 'flex';
        document.getElementById('final-score').textContent = this.score;
    }

    hideGameOver() {
        document.getElementById('game-over').style.display = 'none';
    }
}

let game;

function newGame() {
    game = new Game2048();
}

window.onload = () => {
    game = new Game2048();
};