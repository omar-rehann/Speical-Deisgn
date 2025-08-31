let icon = document.querySelector(".toggle");
let links = document.querySelector(".links ul");
let back = document.querySelector(".background");
let setting_icon = document.querySelector(".setting");
let section_color = document.querySelector(".color");
// start event local storage
let all_color = document.querySelectorAll(".color .title .colors div");
let all_bullet = document.querySelectorAll(".bullet a");
let section_content = document.querySelector("section .background .content");
let element_about = document.querySelector(".about .text .about");
let gell = document.querySelector(".gallery  .start  .gall");
let element_fetures = document.querySelector(".fetures .start_fetures .fetures");
let element_line = document.querySelectorAll(".fetures .content .box h5.line");
console.log(element_line);
let contact_element = document.querySelector(".contact .contact h4");
let btn = document.querySelector(".contact button.send");

// event navbar
icon.onclick = function() {
    links.classList.toggle("active");
    if (icon.classList.contains("fa-bars")) {
        icon.classList.add("fa-x");
        icon.classList.remove("fa-bars");

    } else {
        icon.classList.remove("fa-x");
        icon.classList.add("fa-bars");
    }

};
// start changebackgroundoclor
function changebackground() {
    let photos = ["imgs/05.jpg", "imgs/04.jpg", "imgs/03.jpg", "imgs/02.jpg", "imgs/01.jpg"];
    let random = Math.floor(Math.random() * photos.length);
    back.style.backgroundImage = `url(${photos[random]})`;
}
setInterval(changebackground, 5000);
// start setting icon
setting_icon.onclick = function() {
    section_color.classList.toggle("active");

};

// start changecolor all section template
let bg = [...all_bullet, section_content, btn, ...element_line];
let colors = [element_about, gell, element_fetures, contact_element];

// start background + text color
all_color.forEach((e, index) => {
    e.onclick = function() {
        let chosen;
        if (index === 0) {
            chosen = "black";
        } else if (index === 1) {
            chosen = "green";
        } else if (index === 2) {
            chosen = "gold";
        } else if (index === 3) {
            chosen = "#7F1D1D";
        }

        // Backgroun Color
        bg.forEach((el) => {
            el.style.backgroundColor = chosen;
        });
        window.localStorage.setItem("color", chosen);

        // All Text
        colors.forEach((el) => {
            el.style.color = chosen;
            el.style.fontWeight = "bold";
        });
        window.localStorage.setItem("colors", chosen);
    };
});

// استرجاع الخلفية
let savedColor = window.localStorage.getItem("color") || null;
if (savedColor) {
    bg.forEach(el => {
        el.style.backgroundColor = savedColor;
    });
}

// استرجاع النصوص
let savedColors = window.localStorage.getItem("colors") || null;
if (savedColors) {
    colors.forEach(el => {
        el.style.color = savedColors;
    });
}