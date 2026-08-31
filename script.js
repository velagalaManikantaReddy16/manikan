// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");


menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});



document.querySelectorAll("#navLinks a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});



// ================= TYPING EFFECT =================

const typingText =
    document.getElementById("typing");


const words = [

    "CSE Student",

    "Python Developer",

    "Web Developer",

    "AI Enthusiast",

    "Problem Solver"

];


let wordIndex = 0;

let charIndex = 0;

let deleting = false;



function typeEffect() {

    const currentWord =
        words[wordIndex];


    if (!deleting) {

        typingText.textContent =
            currentWord.substring(
                0,
                charIndex + 1
            );

        charIndex++;


        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    }

    else {

        typingText.textContent =
            currentWord.substring(
                0,
                charIndex - 1
            );

        charIndex--;


        if (charIndex === 0) {

            deleting = false;

            wordIndex++;


            if (wordIndex === words.length) {

                wordIndex = 0;

            }

        }

    }


    setTimeout(

        typeEffect,

        deleting ? 60 : 100

    );

}


typeEffect();



// ================= BACK TO TOP =================

const topBtn =
    document.getElementById("topBtn");


window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "flex";

        topBtn.style.alignItems = "center";

        topBtn.style.justifyContent = "center";

    }

    else {

        topBtn.style.display = "none";

    }

});



topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});



// ================= CONTACT FORM =================

const contactForm =
    document.getElementById("contactForm");


contactForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            document.getElementById("name").value;


        alert(

            "Thank you, " +
            name +
            "! Your message has been received."

        );


        contactForm.reset();

    }
);