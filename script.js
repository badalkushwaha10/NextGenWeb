// STICKY NAVBAR EFFECT

window.addEventListener("scroll", function () {

const header = document.querySelector("header");

if (window.scrollY > 50) {

header.style.background = "rgba(255,255,255,0.98)";
header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";

}

else {

header.style.background = "rgba(255,255,255,0.95)";
header.style.boxShadow = "none";

}

});



// SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function (e) {

e.preventDefault();

const target = document.querySelector(this.getAttribute("href"));

if (target) {

target.scrollIntoView({

behavior: "smooth"

});

}

});

});




// COUNTER ANIMATION

const counters = document.querySelectorAll(".stat-box h2");

const speed = 100;

counters.forEach(counter => {

const animate = () => {

const value = +counter.innerText.replace(/\D/g, "");

const data = +counter.getAttribute("data-count") || value;

const time = data / speed;

const current = +counter.innerText.replace(/\D/g, "");

if (current < data) {

counter.innerText = Math.ceil(current + time) + "+";

setTimeout(animate, 20);

}

else {

counter.innerText = data + "+";

}

};

counter.setAttribute("data-count", counter.innerText.replace(/\D/g, ""));

counter.innerText = "0+";

animate();

});




// SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if (entry.isIntersecting) {

entry.target.classList.add("show");

}

});

}, {

threshold: 0.2

});



document.querySelectorAll(

".service-card, .stat-box, .about-image, .about-content"

).forEach(el => {

el.classList.add("hidden");

observer.observe(el);

});




// ACTIVE NAV LINK

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop = section.offsetTop - 150;

if (pageYOffset >= sectionTop) {

current = section.getAttribute("id");

}

});

navLinks.forEach(link => {

link.classList.remove("active");

if (link.getAttribute("href") === "#" + current) {

link.classList.add("active");

}

});

});




// PAGE LOADED ANIMATION

window.addEventListener("load", () => {

document.body.style.opacity = "1";

});
