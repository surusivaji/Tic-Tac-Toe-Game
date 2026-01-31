$(function () {
    let board = Array(9).fill('');
    let current = 'X', active = true;
    let scoreX = 0, scoreO = 0;
    let soundOn = true, aiOn = false;

    const wins = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

    function status(t) {
        $('.status').html(t);
    }
    function playSound(id) {
        if (soundOn)
            document.getElementById(id).play();
    }
    function confettiBurst() {
        for (let i = 0; i < 120; i++) {
            let c = $('<div class="confetti"></div>');
            let a = Math.random() * 2 * Math.PI, r = Math.random() * 300 + 50;
            c.css({ '--x': Math.cos(a) * r + 'px', '--y': Math.sin(a) * r + 'px', background: `hsl(${Math.random() * 360},90%,60%)` });
            $('body').append(c);
            setTimeout(() => c.remove(), 1400);
        }
    }

    function showWin(p) {
        let total = p === 'X' ? ++scoreX : ++scoreO; $('#score' + p).text(total);
        $('.popupIcon').html('<div class="crown">👑</div>');
        $('.popupText').html(`Player ${p} Wins!`);
        $('.popupSub').html(`Total Wins: <b>${total}</b>`); 
        $('.overlay').addClass('show'); confettiBurst(); playSound('winSound');
    }
    function showDraw() {
        $('.popupIcon').html('<div style="font-size:3rem">🤝</div>');
        $('.popupText').text('Match Draw'); 
        $('.popupSub').text('Well played both players'); 
        $('.overlay').addClass('show');
        playSound('drawSound');
    }

    function aiMove() {
        if (!active || !aiOn)
            return;
        let empty = board.map((v, i) => v === '' ? i : null).filter(v => v !== null);
        if (empty.length === 0)
            return;
        let move = empty[Math.floor(Math.random() * empty.length)]; $('.cell').eq(move).click();
    }

    $('.cell').click(function () {
        const i = $(this).data('i');
        if (!active || board[i])
            return;
        board[i] = current;
        $(this).text(current).addClass(current);
        playSound('moveSound');

        for (let w of wins) {
            if (board[w[0]] && board[w[0]] === board[w[1]] && board[w[1]] === board[w[2]]) {
                w.forEach(x => $('.cell').eq(x).addClass('win'));
                active = false;
                setTimeout(() => showWin(current), 500); return;
            }
        }
        if (!board.includes('')) {
            active = false;
            setTimeout(showDraw, 500);
            return;
        }
        current = current === 'X' ? 'O' : 'X';
        status(`Player <b>${current}</b>'s Turn`);
        if (aiOn && current === 'O') {
            setTimeout(aiMove, 300);
        }
    });

    $('.playAgain').click(function () {
        board.fill('');
        current = 'X';
        active = true;
        $('.cell').text('').removeClass('X O win');
        $('.overlay').removeClass('show');
        status("Player <b>X</b>'s Turn");
    });

    $('.theme-dot').click(function () {
        $('body').removeClass('bg-purple bg-green bg-pink bg-blue bg-orange').addClass($(this).data('theme'));
    });
    $('.theme-toggle').click(function () {
        $('body').toggleClass('dark');
        $(this).text($('body').hasClass('dark') ? '☀️' : '🌙');
    });
    $('.options-toggle').click(function () {
        $('#optionsPanel').fadeToggle();
    });
    $('#soundToggle').change(function () {
        soundOn = this.checked;
    });
    $('#aiToggle').change(function () {
        aiOn = this.checked;
    });
    $('#resetScores').click(function () {
        scoreX = 0; scoreO = 0; $('#scoreX').text('0');
        $('#scoreO').text('0');
    });
});