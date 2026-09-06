let gameSeq = [];
let userSeq = [];

let btns = ["red", "green", "yellow", "purple"];

let started = false;
let level = 0;
let highScore = Number(localStorage.getItem("simonHighScore")) || 0;

let h2 = document.querySelector("h2");
let score = document.querySelector("#score");
let highScoreText = document.querySelector("#high-score");
let startBtn = document.querySelector(".start-btn");
highScoreText.innerText = highScore;

document.addEventListener("keypress", startGame);
startBtn.addEventListener("click", startGame);

function startGame() {
    if (started == false) {
        console.log("game is started");
        started = true;
        gameSeq = [];
        userSeq = [];
        level = 0;
        levelUp();
    }
}

function playTone(color) {
    let audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    let oscillator = audioCtx.createOscillator();
    let gain = audioCtx.createGain();
    let frequencies = {
        red: 220,
        green: 294,
        yellow: 349,
        purple: 440,
        wrong: 120,
    };

    oscillator.frequency.value = frequencies[color];
    oscillator.connect(gain);
    gain.connect(audioCtx.destination);
    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.2);
}

function gameFlash(btn) {
    btn.classList.add("flash");
    playTone(btn.id);
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 250);
}
function userFlash(btn) {
    btn.classList.add("userflash");
    playTone(btn.id);
    setTimeout(() => {
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp() {
    userSeq = []; // Reset user sequence for new level
    level++;
    h2.innerText = `Level ${level}`;
    score.innerText = level - 1;
    
    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkAns(idx) {
    // let idx = userSeq.length - 1; 
    
    if(userSeq[idx] === gameSeq[idx]){
        console.log("same value");
        // Check if user has completed the entire sequence
        if(userSeq.length === gameSeq.length){
            setTimeout(levelUp, 1000); // Move to next level after 1 second
        }
    }else{
        let finalScore = level - 1;
        updateHighScore(finalScore);
        h2.innerHTML = `Game over! Your score was <b>${finalScore}</b> <br>Press any key or Start Game to restart`;
        playTone("wrong");
        document.querySelector("body").classList.add("game-over");
        setTimeout(() => {
            document.querySelector("body").classList.remove("game-over");
        }, 150);
        resetGame();
    }
}

function btnPress() {
    if(started == false) return; // Don't allow clicks if game not started
    
    let btn = this;
    userFlash(btn);
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    console.log(userColor);
    checkAns(userSeq.length-1);
}

function resetGame() {
    started = false;
    level = 0;
    gameSeq = [];
    userSeq = [];
    score.innerText = 0;
}

function updateHighScore(finalScore) {
    if (finalScore > highScore) {
        highScore = finalScore;
        localStorage.setItem("simonHighScore", highScore);
        highScoreText.innerText = highScore;
    }
}

let allBtns = document.querySelectorAll(".btn");
for(let btn of allBtns){
    btn.addEventListener("click", btnPress);
}
