AOS.init({
    duration: 1000,
    once: false,
    easing: "ease-in-out",
});

function openhamburgerMenu() {
    document.getElementsByClassName("mobile-menu")[0].style.display = "block";
}

function closehamburgerMenu() {
    document.getElementsByClassName("mobile-menu")[0].style.display = "none";
}