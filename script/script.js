const burger = document.getElementById("burger");
const compte = document.querySelector(".button-compte");

burger.addEventListener("click", function() {
    compte.classList.toggle("active");
});
