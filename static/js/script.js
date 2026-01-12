const board = document.getElementById('board')
let grid = [];

function init() {
    grid = Array(4).fill().map(() => Array(4).fill(0));
    addNumber();
    addNumber();
    draw();
}

function draw() {
    board.innerHTML = "";
    grid.forEach(row => {
        row.forEach(cell => {
            const div = document.createElement('div');
            div.className = 'cell';
            if (cell === 0) {
                div.textContent = "";
            } else {
                div.textContent = cell;
            }
            board.appendChild(div);
        })
    })
}


function addNumber() {
    let empty = [];
    grid.forEach((row, r) => {
        row.forEach((cell, c) => {
            if (cell === 0) {
                empty.push({ r, c });
            }
        })
    })

    if (empty.length === 0) return;
    let spot = empty[Math.floor(Math.random() * empty.length)];
    if (Math.random() < 0.9) {
        grid[spot.r][spot.c] = 2;
    } else {
        grid[spot.r][spot.c] = 4;
    }
}


function slide(row) {
    let arr = row.filter(v => v);
    arr.forEach((value, i) => {
        if (value === arr[i + 1]) {
            arr[i] = value * 2;
            arr[i + 1] = 0;
        }
    })

    arr = arr.filter(v => v);
    while (arr.length < 4) {
        arr.push(0)
    }
    return arr;
}


function moveLeft() {
    grid = grid.map(row => slide(row));
    addNumber();
}


function moveRight() {
    grid = grid.map(row => slide(row.slice().reverse()).reverse())
    addNumber();
}

function moveUp() {
    for (let c = 0; c < 4; c++) {
        let col = slide(grid.map(r => r[c]));
        for (let r = 0; r < 4; r++) grid[r][c] = col[r];
    }
    addNumber();
}
function moveDown() {
    for (let c = 0; c < 4; c++) {
        let col = slide(grid.map(r => r[c]).reverse()).reverse();
        for (let r = 0; r < 4; r++) grid[r][c] = col[r];
    }
    addNumber();
}


document.addEventListener("keydown", e=>{
    if(e.key === "ArrowLeft")moveLeft();
    if(e.key === "ArrowRight")moveRight();
    if(e.key === "ArrowUp")moveUp();
    if(e.key === "ArrowDown")moveDown();
    draw();
})

init();