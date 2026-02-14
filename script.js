/* ===== Typing text (INDEX PAGE ONLY) ===== */
const introText = "Every love story is beautiful, but ours is my favourite ❤️";
let i = 0;

function typeIntro() {
    const el = document.getElementById("introLine");
    if (!el) return; // prevents running on other pages

    if (i < introText.length) {
        el.innerHTML += introText.charAt(i);
        i++;
        setTimeout(typeIntro, 70);
    }
}

/* ===== Floating hearts (ALL PAGES) ===== */
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = Math.random() * 18 + 14 + "px";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 400);

/* ===== Navigation Functions ===== */
function startStory() {
    const music = document.getElementById("bgMusic");
    if (music) {
        music.play().catch(() => {});
        localStorage.setItem("playMusic", "yes");
    }
    setTimeout(() => { window.location.href = "firstmeet.html"; }, 500);
}

function goToOuting() {
    localStorage.setItem("playMusic", "yes");
    window.location.href = "firstout.html";
}

function goToKissing() {
    localStorage.setItem("playMusic", "yes");
    window.location.href = "firstkiss.html";
}

function goToMovie() {
    localStorage.setItem("playMusic", "yes");
    window.location.href = "movie.html";
}

function goToMaze() {
    localStorage.setItem("playMusic", "yes");
    window.location.href = "puzzle.html";
}

function goToEnding() {
    localStorage.setItem("playMusic", "yes");
    window.location.href = "ending.html";
}

/* ===== On Page Load (ALL PAGES) ===== */
window.onload = function () {
    // Run typing only on index page
    if (document.getElementById("introLine")) {
        typeIntro();
    }

    // Continue music on every page
    const music = document.getElementById("bgMusic");
    if (localStorage.getItem("playMusic") === "yes" && music) {
        music.play().catch(() => {});
    }
};

/* ===== LOVE MAZE PAGE (after movie.html) ===== */
function initLoveMaze() {
    const mazeLayout = [
        [0,1,0,0,0,0,0,0],
        [0,1,0,1,1,1,0,0],
        [0,0,0,0,0,1,0,1],
        [1,1,1,1,0,1,0,1],
        [0,0,0,1,0,0,0,1],
        [0,1,0,1,1,1,0,0],
        [0,1,0,0,0,0,0,0],
        [0,1,1,1,1,1,1,2] // goal
    ];

    const maze = document.getElementById("maze");
    if (!maze) return;

    const rows = mazeLayout.length;
    const cols = mazeLayout[0].length;

    let playerPos = { row: 0, col: 0 };

    function drawMaze() {
        maze.innerHTML = "";
        maze.style.display = "grid";
        maze.style.gridTemplateColumns = `repeat(${cols}, 50px)`;
        maze.style.gridTemplateRows = `repeat(${rows}, 50px)`;
        maze.style.gap = "2px";

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const div = document.createElement("div");
                div.classList.add("cell");

                if (mazeLayout[r][c] === 1) div.classList.add("wall");
                if (mazeLayout[r][c] === 2) {
                    div.classList.add("goal");
                    div.innerText = "💌";
                }
                if (playerPos.row === r && playerPos.col === c) {
                    div.classList.add("player");
                    div.innerText = "❤️";
                }

                maze.appendChild(div);
            }
        }
    }

    document.addEventListener("keydown", function(e) {
        let newRow = playerPos.row;
        let newCol = playerPos.col;

        if (e.key === "ArrowUp") newRow--;
        if (e.key === "ArrowDown") newRow++;
        if (e.key === "ArrowLeft") newCol--;
        if (e.key === "ArrowRight") newCol++;

        if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
            if (mazeLayout[newRow][newCol] !== 1) {
                playerPos.row = newRow;
                playerPos.col = newCol;
            }
        }

        drawMaze();

        if (mazeLayout[playerPos.row][playerPos.col] === 2) {
            alert("Yay! ❤️ You reached the goal!");
        }
    });

    drawMaze();
}
