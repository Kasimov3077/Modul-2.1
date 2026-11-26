const menuButton = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav");

menuButton.addEventListener("click", function(){
    if (menu.classList.contains("show")) {
        menu.classList.remove("show");
        menuButton.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    } else {
        menu.classList.add("show");
        menuButton.classList.add("open");
        menuButton.setAttribute("aria-expanded", "true");
    }
});

document.addEventListener("keydown", function(event){
    if (event.key === "Escape") {
        menu.classList.remove("show");
        menuButton.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    }
});
