let inputEl = document.querySelector(".input");
let buttonEl = document.querySelector(".button")

document.querySelector("button").addEventListener("click", () => {
    let search = document.querySelector(".input").value.toLowerCase();
    let movies = document.querySelectorAll(".box");

    inputEl.value = "";

    // if (inputEl.trim().length < 1) {
    //     return;
    // }

    movies.forEach((movie) => {
        let title = movie.querySelector("h2").innerText.toLocaleLowerCase();
        if (title.includes(search)) {
            movie.style.display = "block";
        } else {
            movie.style.display = "none";
        }
    })
});