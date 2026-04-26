const container = document.querySelector(".container");
container.classList.add("container");




function createGrid(gridSize) {
    const newContainerSize = gridSize * 52;
    container.setAttribute("style", `width: ${newContainerSize}px`);



    for (let index = 0; index < gridSize; index++) {
        for (let index = 0; index < gridSize; index++) {
            const myDiv = document.createElement("div");
            myDiv.classList.add("box");
            container.appendChild(myDiv);


            myDiv.addEventListener('mouseenter', (event) => {
                myDiv.setAttribute("style", "background: black;");
            });
        }
    }
}

createGrid(16);

const newGridButton = document.querySelector("#new-grid-button");

newGridButton.addEventListener("click", () => {
    const newGridSize = Number(prompt("Please enter a new size for your grid: "));

    if (newGridSize !== null && !Number.isNaN(newGridSize) && newGridSize > 0 && newGridSize <= 100) {
        createGrid(newGridSize);
    } else {
        console.log("Invalid input.");
    }
});

