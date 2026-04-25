const container = document.querySelector(".container");
container.classList.add("container");



for (let index = 0; index < 16; index++) {
    const myDiv = document.createElement("div");
    myDiv.classList.add("box");
    container.appendChild(myDiv);
}

