/* ==========================================================
   PORTFOLIO SCRIPT.JS
   PART 3A
   ----------------------------------------------------------
   Features:
   ✓ Loader
   ✓ Typing Animation
   ✓ Dark Mode
   ✓ Scroll Progress Bar
==========================================================*/


// =====================================
// PRELOADER
// =====================================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (!loader) return;

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

        setTimeout(() => {

            loader.style.display = "none";

        }, 600);

    }, 800);

});


// =====================================
// TYPING EFFECT
// =====================================

const typingElement = document.getElementById("typing-text");

const textArray = [

    "AI & Machine Learning Enthusiast",

    "Python Developer",

    "Building Intelligent Systems",

    "Intelligent Document Processing",

    "Kathak Dancer",

    "Always Learning"

];

let textIndex = 0;

let characterIndex = 0;

let deleting = false;

function typingAnimation() {

    if (!typingElement) return;

    const currentText = textArray[textIndex];

    if (!deleting) {

        typingElement.textContent =
            currentText.substring(0, characterIndex);

        characterIndex++;

        if (characterIndex > currentText.length) {

            deleting = true;

            setTimeout(typingAnimation, 1600);

            return;

        }

    }

    else {

        typingElement.textContent =
            currentText.substring(0, characterIndex);

        characterIndex--;

        if (characterIndex < 0) {

            deleting = false;

            textIndex++;

            if (textIndex >= textArray.length) {

                textIndex = 0;

            }

            characterIndex = 0;

        }

    }

    setTimeout(

        typingAnimation,

        deleting ? 45 : 85

    );

}

typingAnimation();


// =====================================
// DARK MODE
// =====================================

const themeButton = document.getElementById("theme-btn");

const body = document.body;


// Load saved preference

if (localStorage.getItem("theme") === "dark") {

    body.classList.add("dark");

    if (themeButton) {

        themeButton.innerHTML =
            '<i class="ri-sun-line"></i>';

    }

}

else {

    if (themeButton) {

        themeButton.innerHTML =
            '<i class="ri-moon-line"></i>';

    }

}


if (themeButton) {

    themeButton.addEventListener("click", () => {

        body.classList.toggle("dark");

        if (body.classList.contains("dark")) {

            localStorage.setItem(

                "theme",

                "dark"

            );

            themeButton.innerHTML =
                '<i class="ri-sun-line"></i>';

        }

        else {

            localStorage.setItem(

                "theme",

                "light"

            );

            themeButton.innerHTML =
                '<i class="ri-moon-line"></i>';

        }

    });

}



// =====================================
// SCROLL PROGRESS BAR
// =====================================

const progressBar =
    document.getElementById("progress-bar");


window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 100;

    if (progressBar) {

        progressBar.style.width =
            progress + "%";

    }

});


// =====================================
// CONSOLE MESSAGE
// =====================================

console.log("Portfolio Part 3A Loaded");/* ==========================================================
   PART 3B
   -----------------------------------------
   ✓ Custom Cursor
   ✓ Scroll Reveal Animation
   ✓ Active Navigation
   ✓ Smooth Scroll
==========================================================*/


// =========================================
// CUSTOM CURSOR
// =========================================

const cursor = document.querySelector(".cursor");
const cursorOuter = document.querySelector(".cursor2");

window.addEventListener("mousemove", (e) => {

    if (!cursor || !cursorOuter) return;

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    cursorOuter.style.left = e.clientX + "px";
    cursorOuter.style.top = e.clientY + "px";

});



// Hover Animation

document.querySelectorAll("a, button").forEach((item) => {

    item.addEventListener("mouseenter", () => {

        if (!cursorOuter) return;

        cursorOuter.style.transform =
            "translate(-50%, -50%) scale(1.8)";

        cursorOuter.style.borderColor = "#C89A37";

    });

    item.addEventListener("mouseleave", () => {

        if (!cursorOuter) return;

        cursorOuter.style.transform =
            "translate(-50%, -50%) scale(1)";

        cursorOuter.style.borderColor = "#C89A37";

    });

});




// =========================================
// SCROLL REVEAL
// =========================================

const revealElements = document.querySelectorAll(

    "section,\
    .skill-card,\
    .project-card,\
    .timeline-item,\
    .book,\
    .stat"

);

const revealObserver = new IntersectionObserver(

(entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform =
                "translateY(0px)";

            revealObserver.unobserve(entry.target);

        }

    });

},

{
    threshold:0.15
}

);



revealElements.forEach((element)=>{

    element.style.opacity="0";

    element.style.transform="translateY(45px)";

    element.style.transition="all .9s ease";

    revealObserver.observe(element);

});






// =========================================
// ACTIVE NAVBAR
// =========================================

const sections = document.querySelectorAll("section");

const navLinks =
document.querySelectorAll("nav ul li a");


window.addEventListener("scroll",()=>{

    let currentSection="";

    sections.forEach(section=>{

        const sectionTop=
        section.offsetTop-180;

        if(window.scrollY>=sectionTop){

            currentSection=
            section.getAttribute("id");

        }

    });


    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(

            link.getAttribute("href")
            ===
            "#" + currentSection

        ){

            link.classList.add("active");

        }

    });

});






// =========================================
// SMOOTH SCROLL
// =========================================

document.querySelectorAll('a[href^="#"]')

.forEach(anchor=>{

anchor.addEventListener("click",(e)=>{

const target=document.querySelector(

anchor.getAttribute("href")

);

if(target){

e.preventDefault();

target.scrollIntoView({

behavior:"smooth",

block:"start"

});

}

});

});






// =========================================
// NAVBAR SHADOW
// =========================================

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>60){

header.style.boxShadow=
"0 10px 30px rgba(0,0,0,.08)";

}

else{

header.style.boxShadow="none";

}

});






// =========================================
// BUTTON RIPPLE EFFECT
// =========================================

document.querySelectorAll(

".primary-btn,.secondary-btn,.contact-buttons a"

)

.forEach(button=>{

button.addEventListener("click",(e)=>{

const circle=document.createElement("span");

const diameter=Math.max(

button.clientWidth,

button.clientHeight

);

circle.style.width=diameter+"px";

circle.style.height=diameter+"px";

circle.style.position="absolute";

circle.style.borderRadius="50%";

circle.style.background="rgba(255,255,255,.35)";

circle.style.left=

e.offsetX-diameter/2+"px";

circle.style.top=

e.offsetY-diameter/2+"px";

circle.style.pointerEvents="none";

circle.style.transform="scale(0)";

circle.style.transition=".5s";

button.appendChild(circle);

requestAnimationFrame(()=>{

circle.style.transform="scale(2.5)";

circle.style.opacity="0";

});

setTimeout(()=>{

circle.remove();

},500);

});

});






// =========================================
// END PART 3B
// =========================================

console.log("Part 3B Loaded Successfully");