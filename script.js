/// ===============================
// Typing Animation
// ===============================

const words = [
    "Computer Engineering Student",
    "Java Developer",
    "Frontend Developer",
    "Web Developer",
    "Problem Solver"
];

let wordIndex = 0;
let letterIndex = 0;
let currentWord = "";
let currentLetter = "";

function typingEffect() {

    if (wordIndex == words.length) {
        wordIndex = 0;
    }

    currentWord = words[wordIndex];
    currentLetter = currentWord.slice(0, ++letterIndex);

    document.getElementById("typing").textContent = currentLetter;

    if (currentLetter.length == currentWord.length) {

        wordIndex++;
        letterIndex = 0;

        setTimeout(typingEffect, 1500);

    }

    else {

        setTimeout(typingEffect, 100);

    }

}

typingEffect();


// ===============================
// Active Navbar
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {

            link.classList.add("active");

        }

    });

});


// ===============================
// Navbar Color Change
// ===============================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.background = "#08192d";

    }

    else {

        navbar.style.background = "#0b1f3a";

    }

});


// ===============================
// Scroll Reveal Animation
// ===============================

const hiddenElements = document.querySelectorAll(
".card,.project-card,.edu-card"
);

const observer = new IntersectionObserver((entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0px)";

}

});

});

hiddenElements.forEach((el)=>{

el.style.opacity="0";

el.style.transform="translateY(40px)";

el.style.transition="all .8s ease";

observer.observe(el);

});


// ===============================
// Back To Top Button
// ===============================

const btn = document.createElement("button");

btn.innerHTML = "↑";

btn.id = "topBtn";

document.body.appendChild(btn);

btn.style.position="fixed";
btn.style.bottom="25px";
btn.style.right="25px";
btn.style.padding="12px 18px";
btn.style.fontSize="20px";
btn.style.border="none";
btn.style.borderRadius="50%";
btn.style.cursor="pointer";
btn.style.background="#0b1f3a";
btn.style.color="white";
btn.style.display="none";

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

btn.style.display="block";

}

else{

btn.style.display="none";

}

});

btn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});