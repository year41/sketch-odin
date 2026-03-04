const container = document.querySelector("#container");

function createGrid(number = 16) {
    container.innerHTML = "";
    let grid = 0;

    do {
        const square = document.createElement("div");
        square.classList.add("square");
        const squareWidth = (500 - number) / number;
        square.style.width = `${squareWidth.toString()}px`
        container.appendChild(square);
        grid++;
    } while (grid < (number * number));

    const allGrid = document.querySelectorAll(".square");

    allGrid.forEach(square => {
        square.addEventListener("mouseenter", () => {
            square.style.backgroundColor = "yellow";
        });
    });
};

function getRandomCol() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`;
};

createGrid();

const reset = document.createElement("button");
reset.textContent = "Reset";
document.body.insertBefore(reset, container);

reset.addEventListener("click", () => {
    let numOfSquares = prompt("How many squares per side would you like? (100 max)", 16);
    createGrid(numOfSquares);
});

const randomCol = document.createElement("button");
randomCol.textContent = "Reset with Random Colors";
document.body.insertBefore(randomCol, container);

randomCol.addEventListener("click", () => {
    let numOfSquares = prompt("How many squares per side would you like? (100 max)", 16);
    createGrid(numOfSquares);

    const allGrid = document.querySelectorAll(".square");
    allGrid.forEach(square => {
        square.addEventListener("mouseenter", () => {
            square.style.backgroundColor = getRandomCol();
        });
    });
});

const opacity = document.createElement("button");
opacity.textContent = "Reset with Progressive Darkness";
document.body.insertBefore(opacity, container);

opacity.addEventListener("click", () => {
    let progressDark = 0;
    let numOfSquares = prompt("How many squares per side would you like? (100 max)", 16);
    createGrid(numOfSquares);

    const allGrid = document.querySelectorAll(".square");
    allGrid.forEach(square => {
        square.addEventListener("mouseenter", () => {
            square.style.backgroundColor = "black";
            square.style.opacity = progressDark += 0.008;
        });
    });
});