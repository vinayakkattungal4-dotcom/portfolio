// Active Navigation Link

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");


        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });


});



// Typing Animation

const words = [
    "B.Tech Computer Science Student",
    "Web Developer",
    "Software Engineer Enthusiast",
    "Tech Explorer"
];


const typingElement = document.getElementById("typing");

let wordIndex = 0;
let charIndex = 0;
let deleting = false;


function typing(){

    let currentWord = words[wordIndex];


    if(!deleting){

        typingElement.textContent = currentWord.substring(0,charIndex);
        charIndex++;


        if(charIndex > currentWord.length){

            deleting = true;
            setTimeout(typing,1200);
            return;

        }


    }else{

        typingElement.textContent = currentWord.substring(0,charIndex);
        charIndex--;


        if(charIndex < 0){

            deleting=false;
            wordIndex++;


            if(wordIndex >= words.length){
                wordIndex=0;
            }

        }

    }


    setTimeout(typing,100);

}


typing();