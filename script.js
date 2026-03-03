const container = document.querySelector("#container");

function createGrid (number = 16) {
    container.innerHTML = "";
    let grid = 0

    do {
        const square = document.createElement("div");
        square.classList.add("square");
        const squareWidth = (500 - number) / number;
        square.style.width = `${squareWidth.toString()}px`
        container.appendChild(square);
        grid ++;
    } while (grid < (number * number));

    const allGrid = document.querySelectorAll(".square");

    allGrid.forEach(square => {
        square.addEventListener("mouseenter", () => {
            square.style.backgroundColor = "yellow";
        });
    });
};

createGrid();

const reset = document.createElement("button");
reset.textContent = "Reset"
document.body.insertBefore(reset, container);

reset.addEventListener("click", () => {
    let numOfSquares = prompt("How many squares per side would you like? (100 max)", 16);
    createGrid(numOfSquares);
})














console.log('All read');