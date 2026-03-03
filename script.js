const container = document.querySelector("#container");

let grid = 0

do {
    const square = document.createElement("div");
    square.classList.add("square");
    const squareWidth = (500 - 19) / 19;
    square.style.width = `${squareWidth.toString()}px`
    container.appendChild(square);
    grid ++;
} while (grid < (19 * 19));