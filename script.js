const container = document.querySelector("#container");

let grid = 0

do {
    const square = document.createElement("div");
    square.classList.add("square");
    const squareWidth = (500 - 16) / 16;
    square.style.width = `${squareWidth.toString()}px`
    container.appendChild(square);
    grid ++;
} while (grid < (16 * 16));

const singleSquare = document.querySelector(".square");
singleSquare.addEventListener("mouseenter", (event) => {
    singleSquare.style.color = "black";
})