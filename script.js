/**
 * کلاس اصلی بازی دوز با پیاده‌سازی الگوریتم Minimax
 * این کلاس تمام منطق بازی، هوش مصنوعی و مدیریت حالت‌ها را کنترل می‌کند
 */
class TicTacToe {
    /**
     * سازنده کلاس - مقداردهی اولیه متغیرهای بازی
     */
    constructor() {
        // آرایه 9 عنصری برای نمایش صفحه بازی (3x3)
        this.board = Array(9).fill('');
        
        // بازیکن فعلی - X برای انسان، O برای AI
        this.currentPlayer = 'X'; // Player is X, AI is O
        
        // وضعیت فعال بودن بازی
        this.gameActive = true;
        
        // امتیازات بازی - برای ذخیره نتایج
        this.scores = {
            player: 0,  // امتیاز بازیکن
            ai: 0,      // امتیاز AI
            tie: 0      // امتیاز مساوی
        };
        
        // سطح دشواری پیش‌فرض
        this.difficulty = 'medium';
        
        // راه‌اندازی اولیه بازی
        this.initializeGame();
    }

    /**
     * راه‌اندازی اولیه بازی
     * تنظیم event listeners، نمایش اولیه و بارگذاری امتیازات
     */
    initializeGame() {
        // تنظیم event listeners برای تعامل کاربر
        this.setupEventListeners();
        
        // به‌روزرسانی نمایش اولیه بازی
        this.updateDisplay();
        
        // بارگذاری امتیازات ذخیره شده از localStorage
        this.loadScores();
    }

    /**
     * تنظیم event listeners برای تعامل کاربر
     * شامل کلیک روی سلول‌ها، دکمه‌ها و انتخاب سطح دشواری
     */
    setupEventListeners() {
        // تنظیم event listener برای سلول‌های صفحه بازی
        const cells = document.querySelectorAll('.cell');
        cells.forEach(cell => {
            cell.addEventListener('click', (e) => {
                // دریافت index سلول کلیک شده
                const index = parseInt(e.target.dataset.index);
                // اجرای حرکت در آن سلول
                this.makeMove(index);
            });
        });

        // تنظیم event listener برای دکمه بازی جدید
        document.getElementById('new-game').addEventListener('click', () => {
            this.newGame();
        });

        // تنظیم event listener برای دکمه ریست امتیازات
        document.getElementById('reset-scores').addEventListener('click', () => {
            this.resetScores();
        });

        // تنظیم event listener برای تغییر سطح دشواری
        document.getElementById('difficulty').addEventListener('change', (e) => {
            // به‌روزرسانی سطح دشواری
            this.difficulty = e.target.value;
            // نمایش پیام تغییر سطح دشواری
            this.showToast(`سطح دشواری به ${this.getDifficultyText()} تغییر یافت`, 'info');
        });
    }

    /**
     * اجرای حرکت در سلول مشخص شده
     * @param {number} index - شماره سلول (0-8)
     */
    makeMove(index) {
        // بررسی اینکه آیا بازی فعال است و سلول خالی است
        if (!this.gameActive || this.board[index] !== '') {
            return;
        }

        // اجرای حرکت بازیکن
        this.board[index] = this.currentPlayer;
        this.updateCell(index, this.currentPlayer);
        
        // بررسی برنده شدن
        if (this.checkWinner()) {
            this.endGame();
            return;
        }

        // بررسی پر شدن صفحه (مساوی)
        if (this.isBoardFull()) {
            this.endGame('tie');
            return;
        }

        // تغییر نوبت به AI
        this.currentPlayer = 'O';
        this.updateStatus('AI در حال فکر کردن...');
        this.addThinkingAnimation();

        // اجرای حرکت AI با تاخیر برای تجربه کاربری بهتر
        setTimeout(() => {
            this.makeAIMove();
        }, 500);
    }

    /**
     * اجرای حرکت AI با استفاده از الگوریتم Minimax
     */
    makeAIMove() {
        // دریافت بهترین حرکت با استفاده از الگوریتم Minimax
        const aiMove = this.getBestMove();
        
        // اجرای حرکت AI
        this.board[aiMove] = 'O';
        this.updateCell(aiMove, 'O');
        
        // حذف انیمیشن فکر کردن
        this.removeThinkingAnimation();

        // بررسی برنده شدن AI
        if (this.checkWinner()) {
            this.endGame();
            return;
        }

        // بررسی پر شدن صفحه (مساوی)
        if (this.isBoardFull()) {
            this.endGame('tie');
            return;
        }

        // تغییر نوبت به بازیکن
        this.currentPlayer = 'X';
        this.updateStatus('نوبت شما (X)');
    }

    /**
     * یافتن بهترین حرکت برای AI با استفاده از الگوریتم Minimax
     * @returns {number} شماره سلول بهترین حرکت
     */
    getBestMove() {
        // مقداردهی اولیه برای بهترین امتیاز و حرکت
        let bestScore = -Infinity;
        let bestMove = -1;

        // دریافت تمام حرکات ممکن (سلول‌های خالی)
        const availableMoves = this.board
            .map((cell, index) => cell === '' ? index : -1)  // تبدیل سلول‌های خالی به index
            .filter(index => index !== -1);                  // حذف سلول‌های پر

        // اعمال تنظیمات سطح دشواری
        let movesToConsider = availableMoves;
        if (this.difficulty === 'easy') {
            // برای سطح آسان، حرکت تصادفی
            return availableMoves[Math.floor(Math.random() * availableMoves.length)];
        } else if (this.difficulty === 'medium') {
            // برای سطح متوسط، فقط چند حرکت اول را در نظر بگیر
            movesToConsider = availableMoves.slice(0, Math.min(3, availableMoves.length));
        }

        // استفاده از Minimax برای سطح سخت یا متوسط با عمق محدود
        const maxDepth = this.difficulty === 'hard' ? 9 : 3;
        
        // بررسی تمام حرکات ممکن و انتخاب بهترین
        for (let move of movesToConsider) {
            // تست حرکت
            this.board[move] = 'O';
            // محاسبه امتیاز با الگوریتم Minimax
            const score = this.minimax(this.board, 0, false, maxDepth);
            // برگرداندن حرکت
            this.board[move] = '';

            // به‌روزرسانی بهترین امتیاز
            if (score > bestScore) {
                bestScore = score;
                bestMove = move;
            }
        }

        return bestMove;
    }

    /**
     * الگوریتم Minimax - هسته اصلی هوش مصنوعی
     * این الگوریتم تمام حرکات ممکن را بررسی کرده و بهترین حرکت را انتخاب می‌کند
     * 
     * @param {Array} board - صفحه بازی فعلی
     * @param {number} depth - عمق فعلی در درخت بازی
     * @param {boolean} isMaximizing - آیا نوبت AI است (maximizing) یا بازیکن (minimizing)
     * @param {number} maxDepth - حداکثر عمق برای جستجو
     * @returns {number} امتیاز بهترین حرکت
     */
    minimax(board, depth, isMaximizing, maxDepth) {
        // شرایط پایانی (Terminal Conditions)
        
        // اگر AI برنده شده باشد
        if (this.checkWinnerForMinimax(board, 'O')) {
            return 10 - depth;  // امتیاز مثبت با در نظر گرفتن سرعت پیروزی
        }
        
        // اگر بازیکن برنده شده باشد
        if (this.checkWinnerForMinimax(board, 'X')) {
            return depth - 10;  // امتیاز منفی با در نظر گرفتن سرعت باخت
        }
        
        // اگر صفحه پر شده باشد (مساوی)
        if (this.isBoardFullForMinimax(board)) {
            return 0;  // امتیاز خنثی
        }
        
        // اگر به حداکثر عمق رسیده باشیم
        if (depth >= maxDepth) {
            return 0;  // امتیاز خنثی
        }

        // مرحله Maximizing (نوبت AI)
        if (isMaximizing) {
            let bestScore = -Infinity;
            
            // بررسی تمام سلول‌های خالی
            for (let i = 0; i < 9; i++) {
                if (board[i] === '') {
                    // تست حرکت AI
                    board[i] = 'O';
                    // محاسبه امتیاز با فراخوانی بازگشتی
                    const score = this.minimax(board, depth + 1, false, maxDepth);
                    // برگرداندن حرکت
                    board[i] = '';
                    // انتخاب بهترین امتیاز
                    bestScore = Math.max(score, bestScore);
                }
            }
            return bestScore;
        } 
        // مرحله Minimizing (نوبت بازیکن)
        else {
            let bestScore = Infinity;
            
            // بررسی تمام سلول‌های خالی
            for (let i = 0; i < 9; i++) {
                if (board[i] === '') {
                    // تست حرکت بازیکن
                    board[i] = 'X';
                    // محاسبه امتیاز با فراخوانی بازگشتی
                    const score = this.minimax(board, depth + 1, true, maxDepth);
                    // برگرداندن حرکت
                    board[i] = '';
                    // انتخاب بدترین امتیاز (از نظر AI)
                    bestScore = Math.min(score, bestScore);
                }
            }
            return bestScore;
        }
    }

    /**
     * بررسی برنده شدن در بازی
     * @returns {string|null} نماد برنده (X یا O) یا null اگر برنده‌ای نباشد
     */
    checkWinner() {
        // تمام شرایط برنده شدن (8 حالت)
        const winConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // ردیف‌ها (Rows)
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // ستون‌ها (Columns)
            [0, 4, 8], [2, 4, 6]             // قطرها (Diagonals)
        ];

        // بررسی هر شرایط برنده شدن
        for (let condition of winConditions) {
            const [a, b, c] = condition;
            
            // بررسی اینکه آیا سه سلول یکسان و غیر خالی هستند
            if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
                // برجسته کردن سلول‌های برنده
                this.highlightWinningCells(condition);
                // بازگرداندن نماد برنده
                return this.board[a];
            }
        }
        
        // هیچ برنده‌ای وجود ندارد
        return null;
    }

    /**
     * بررسی برنده شدن برای الگوریتم Minimax
     * نسخه ساده‌تر از checkWinner برای استفاده در محاسبات
     * 
     * @param {Array} board - صفحه بازی
     * @param {string} player - نماد بازیکن (X یا O)
     * @returns {boolean} آیا بازیکن برنده شده است
     */
    checkWinnerForMinimax(board, player) {
        // تمام شرایط برنده شدن
        const winConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // ردیف‌ها
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // ستون‌ها
            [0, 4, 8], [2, 4, 6]             // قطرها
        ];

        // بررسی هر شرایط برنده شدن
        for (let condition of winConditions) {
            const [a, b, c] = condition;
            
            // بررسی اینکه آیا سه سلول متعلق به بازیکن هستند
            if (board[a] === player && board[a] === board[b] && board[a] === board[c]) {
                return true;
            }
        }
        
        return false;
    }

    /**
     * بررسی پر شدن صفحه بازی
     * @returns {boolean} آیا صفحه کاملاً پر شده است
     */
    isBoardFull() {
        return !this.board.includes('');  // اگر هیچ سلول خالی نباشد
    }

    /**
     * بررسی پر شدن صفحه برای الگوریتم Minimax
     * @param {Array} board - صفحه بازی
     * @returns {boolean} آیا صفحه کاملاً پر شده است
     */
    isBoardFullForMinimax(board) {
        return !board.includes('');  // اگر هیچ سلول خالی نباشد
    }

    /**
     * برجسته کردن سلول‌های برنده با انیمیشن
     * @param {Array} winningCells - آرایه شماره سلول‌های برنده
     */
    highlightWinningCells(winningCells) {
        winningCells.forEach(index => {
            // پیدا کردن سلول با شماره مشخص شده
            const cell = document.querySelector(`[data-index="${index}"]`);
            // اضافه کردن کلاس انیمیشن برنده
            cell.classList.add('winning');
        });
    }

    /**
     * پایان بازی و مدیریت نتایج
     * @param {string|null} result - نتیجه بازی (player/ai/tie) یا null برای تشخیص خودکار
     */
    endGame(result = null) {
        // غیرفعال کردن بازی
        this.gameActive = false;
        
        // تشخیص نتیجه اگر مشخص نشده باشد
        if (!result) {
            result = this.currentPlayer === 'X' ? 'player' : 'ai';
        }

        // مدیریت نتایج مختلف
        if (result === 'player') {
            // برنده شدن بازیکن
            this.scores.player++;
            this.updateStatus('شما برنده شدید! 🎉');
            this.showToast('تبریک! شما برنده شدید!', 'success');
        } else if (result === 'ai') {
            // برنده شدن AI
            this.scores.ai++;
            this.updateStatus('AI برنده شد! 🤖');
            this.showToast('AI برنده شد! دوباره تلاش کنید.', 'error');
        } else {
            // مساوی
            this.scores.tie++;
            this.updateStatus('مساوی! 🤝');
            this.showToast('بازی مساوی شد!', 'info');
        }

        // به‌روزرسانی نمایش امتیازات و ذخیره
        this.updateScores();
        this.saveScores();
    }

    /**
     * شروع بازی جدید
     */
    newGame() {
        // ریست کردن صفحه بازی
        this.board = Array(9).fill('');
        
        // تنظیم بازیکن اول (انسان)
        this.currentPlayer = 'X';
        
        // فعال کردن بازی
        this.gameActive = true;
        
        // پاک کردن نمایش صفحه بازی
        const cells = document.querySelectorAll('.cell');
        cells.forEach(cell => {
            cell.textContent = '';           // پاک کردن محتوا
            cell.className = 'cell';         // ریست کردن کلاس‌ها
        });

        // به‌روزرسانی وضعیت و نمایش پیام
        this.updateStatus('شما شروع می‌کنید (X)');
        this.showToast('بازی جدید شروع شد!', 'info');
    }

    /**
     * ریست کردن امتیازات بازی
     */
    resetScores() {
        // صفر کردن تمام امتیازات
        this.scores = { player: 0, ai: 0, tie: 0 };
        
        // به‌روزرسانی نمایش و ذخیره
        this.updateScores();
        this.saveScores();
        
        // نمایش پیام
        this.showToast('امتیازات ریست شدند!', 'info');
    }

    /**
     * به‌روزرسانی نمایش سلول
     * @param {number} index - شماره سلول
     * @param {string} player - نماد بازیکن (X یا O)
     */
    updateCell(index, player) {
        // پیدا کردن سلول با شماره مشخص شده
        const cell = document.querySelector(`[data-index="${index}"]`);
        
        // تنظیم محتوا و کلاس
        cell.textContent = player;
        cell.classList.add(player.toLowerCase());  // اضافه کردن کلاس x یا o
    }

    /**
     * به‌روزرسانی پیام وضعیت بازی
     * @param {string} message - پیام جدید
     */
    updateStatus(message) {
        document.getElementById('status').textContent = message;
    }

    /**
     * به‌روزرسانی نمایش امتیازات
     */
    updateScores() {
        document.getElementById('player-score').textContent = this.scores.player;
        document.getElementById('ai-score').textContent = this.scores.ai;
        document.getElementById('tie-score').textContent = this.scores.tie;
    }

    /**
     * اضافه کردن انیمیشن فکر کردن AI
     */
    addThinkingAnimation() {
        document.getElementById('status').classList.add('thinking');
    }

    /**
     * حذف انیمیشن فکر کردن AI
     */
    removeThinkingAnimation() {
        document.getElementById('status').classList.remove('thinking');
    }

    /**
     * دریافت متن فارسی سطح دشواری
     * @returns {string} متن فارسی سطح دشواری
     */
    getDifficultyText() {
        const difficulties = {
            'easy': 'آسان',
            'medium': 'متوسط',
            'hard': 'سخت'
        };
        return difficulties[this.difficulty];
    }

    /**
     * نمایش پیام toast
     * @param {string} message - متن پیام
     * @param {string} type - نوع پیام (success/error/info)
     */
    showToast(message, type = 'info') {
        // حذف toast های قبلی
        const existingToasts = document.querySelectorAll('.toast');
        existingToasts.forEach(toast => toast.remove());

        // ایجاد toast جدید
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);

        // نمایش toast با انیمیشن
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);

        // مخفی کردن toast بعد از 3 ثانیه
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                // حذف کامل از DOM
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

    /**
     * ذخیره امتیازات در localStorage
     */
    saveScores() {
        localStorage.setItem('ticTacToeScores', JSON.stringify(this.scores));
    }

    /**
     * بارگذاری امتیازات از localStorage
     */
    loadScores() {
        const savedScores = localStorage.getItem('ticTacToeScores');
        if (savedScores) {
            // تبدیل JSON به آبجکت
            this.scores = JSON.parse(savedScores);
            // به‌روزرسانی نمایش
            this.updateScores();
        }
    }

    /**
     * به‌روزرسانی نمایش اولیه بازی
     */
    updateDisplay() {
        this.updateStatus('شما شروع می‌کنید (X)');
        this.updateScores();
    }
}

/**
 * راه‌اندازی بازی وقتی صفحه کاملاً بارگذاری شد
 */
document.addEventListener('DOMContentLoaded', () => {
    // ایجاد نمونه جدید از کلاس TicTacToe
    new TicTacToe();
}); 