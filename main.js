// script.js

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// Navbar background on scroll

window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if(window.scrollY > 50){
        header.style.background = "#ffffff";
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    }
    else{
        header.style.background = "white";
        header.style.boxShadow = "none";
    }
});