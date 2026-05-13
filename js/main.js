const gridElement = document.getElementById('maze-grid');
const hpDisplay = document.getElementById('hp-count');
const timerDisplay = document.getElementById('timer');
const stageDisplay = document.getElementById('stage-text');

let level = 1;
let hp = 5;
let isPaused = false; 
let isMemorizing = true;
let timeLeft = 0;
let timerInterval;
let currentPlayerName = "";
let mazeLayout = [];
let playerPos = { x: 0, y: 0 };
let topScore = localStorage.getItem('mazeTopScore') || 0;

document.getElementById('btn-start').onclick = function() {
    const nameInput = document.getElementById('username').value;
    if (nameInput.trim() === "") return alert("Isi nama dulu!");

    currentPlayerName = nameInput.trim();

    document.getElementById('menu-container').style.display = 'none';
    document.getElementById('game-container').style.display = 'block';

    document.querySelector('.user-name').innerHTML = `
        ${currentPlayerName}<br>
        <small>Top Score: <span id="top-score-val">${topScore}</span></small>
    `;
    
    startNewLevel();
};

document.getElementById('btn-pause').onclick = function() {
    isPaused = !isPaused;
    this.innerText = isPaused ? "RESUME" : "PAUSE";
    if (isPaused) {
        clearInterval(timerInterval);
    } else if (isMemorizing) {
        startTimer();
    }
};

function startNewLevel() {
    isMemorizing = true;
    isPaused = false;
    document.getElementById('btn-pause').innerText = "PAUSE";
    
    hp = 5; 
    timeLeft = Math.max(2, 6 - level);
    
    stageDisplay.innerText = `Stage ${level}`;
    hpDisplay.innerText = hp;
    timerDisplay.innerText = timeLeft;
    
    generateMaze(7, 7);
    startTimer();
    render();
}

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (!isPaused) {
            timeLeft--;
            timerDisplay.innerText = timeLeft;
            if (timeLeft <= 0) { 
                clearInterval(timerInterval); 
                isMemorizing = false; 
                render(); 
            }
        }
    }, 1000);
}

async function move(dx, dy) {
    if (isMemorizing || isPaused) return;
    
    let nX = playerPos.x + dx, nY = playerPos.y + dy;
    
    if (nX >= 0 && nX < 7 && nY >= 0 && nY < 7) {
        let cell = mazeLayout[nY][nX];
        
        if (cell === 1) { 
            hp--; 
            hpDisplay.innerText = hp;
            if (hp <= 0) {
                alert("GAME OVER!");
                await ApiService.submitScore(currentPlayerName, level);
                location.reload(); 
            } else {
                alert("Ups! Nabrak tembok.");
            }
        } else if (cell === 3) {
            level++;
            if (level > topScore) {
                topScore = level;
                localStorage.setItem('mazeTopScore', topScore);
            }
            await ApiService.submitScore(currentPlayerName, level);
            alert(`Hebat! Lanjut ke Stage ${level}`);
            startNewLevel();
        } else { 
            mazeLayout[playerPos.y][playerPos.x] = 0;
            playerPos = { x: nX, y: nY };
            mazeLayout[nY][nX] = 2;
            render();
        }
    }
}

function render() {
    gridElement.innerHTML = '';
    mazeLayout.forEach(row => {
        row.forEach(cell => {
            const div = document.createElement('div');
            div.className = 'cell';
            if (cell === 1) { 
                div.classList.add('wall'); 
                if (!isMemorizing) div.classList.add('hidden'); 
            }
            else if (cell === 2) div.classList.add('player');
            else if (cell === 3) div.classList.add('finish');
            gridElement.appendChild(div);
        });
    });
}