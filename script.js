// ===============================
//          Loader
// ===============================

window.addEventListener("load", function () {
    const loader = document.getElementById("loader");
    if (loader) {
        loader.style.display = "none";
    }
});

// ===============================
//          Mobile Menu
// ===============================

const menu = document.querySelector(".menu");
const navLinks = document.querySelector(".nav-links");
menu.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// ===============================
//          Countdown Timer
// ===============================

const weddingDate = new Date("August 12, 2026 02:00:00").getTime();
const timer = setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;
    if (distance < 0) {
        clearInterval(timer);
        document.getElementById("timer").innerHTML =
            "<h2>💍 We Are Married ❤️</h2>";
    }
}, 1000);

// ===============================
//    Floating Hearts Animation
// ===============================

function createHeart() {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.classList.add("heart");
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.animationDuration = (3 + Math.random() * 4) + "s";
    document.body.appendChild(heart);
    setTimeout(() => {
        heart.remove();
    }, 7000);
}
setInterval(createHeart, 500);

// ===============================
//      Scroll Animation
// ===============================

const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            section.classList.add("show-section");
        }
    });
});

// ===============================
//      Music Button
// ===============================

const audio = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
if (musicBtn && audio) {
    musicBtn.addEventListener("click", () => {
        if (audio.paused) {
            audio.play();
            musicBtn.innerHTML = "⏸ Pause Music";
        } else {
            audio.pause();
            musicBtn.innerHTML = "🎵 Play Music";
        }
    });
}

// =========================
//          Lightbox
// =========================

function openImage(src){
document.getElementById("lightbox").style.display="flex";
document.getElementById("lightbox-img").src=src;
}

function closeImage(){
document.getElementById("lightbox").style.display="none";
}

// =========================
//      Flower Rain
// =========================

function createFlower(){
const flower=document.createElement("div");
flower.innerHTML="🌸";
flower.classList.add("flower");
flower.style.left=Math.random()*window.innerWidth+"px";
flower.style.animationDuration=(5+Math.random()*5)+"s";
flower.style.fontSize=(20+Math.random()*20)+"px";
document.body.appendChild(flower);
setTimeout(()=>{
flower.remove();
},10000);
}
setInterval(createFlower,800);

// ===============================
//         Scroll Progress
// ===============================

window.addEventListener("scroll",()=>{
const totalHeight=document.documentElement.scrollHeight-window.innerHeight;
const progress=(window.scrollY/totalHeight)*100;
document.getElementById("progressBar").style.width=progress+"%";
});
function sendRSVP(){
alert("❤️ Thank You!\n\nYour RSVP has been received.\nWe can't wait to celebrate with you.");
}

// ===============================
//          Welcome Popup
// ===============================

function closePopup(){
document.getElementById("welcomePopup").style.display="none";
}
window.onscroll=function(){
if(document.documentElement.scrollTop>300){
document.getElementById("topBtn").style.display="block";
}else{
document.getElementById("topBtn").style.display="none";
}
}

function topFunction(){
window.scrollTo({
top:0,
behavior:"smooth"
});
}

// ============================
//      Fireworks Effect
// ============================

function celebrateWedding(){
    for(let i=0;i<40;i++){
        let fire=document.createElement("div");
        fire.className="firework";
        fire.style.left=Math.random()*100+"vw";
        fire.style.top=Math.random()*100+"vh";
        fire.style.background=`hsl(${Math.random()*360},100%,60%)`;
        document.body.appendChild(fire);
        setTimeout(()=>{
            fire.remove();
        },1200);
    }
}

// ===============================
//      Dark Mode
// ===============================

const dark=document.getElementById("darkBtn");
dark.onclick=()=>{
document.body.classList.toggle("dark");
}

// ===============================
//          Slider images
// ===============================

const images=[
"images/Shiv_11.jpeg",
"images/Shiv_12.jpeg",
"images/Shiv_13.jpeg",
"images/Shiv_14.jpeg",
"images/Shiv_15.jpeg",
"images/Shiv_16.jpeg"
];
let index=0;
setInterval(()=>{
index++;
if(index>=images.length){
index=0;
}
document.getElementById("sliderImage").src=images[index];
},2000);

// ===============================
//          Invite Card
// ===============================

const invite=document.querySelector(".invite-card");
window.addEventListener("scroll",()=>{
const top=invite.getBoundingClientRect().top;
if(top<window.innerHeight-100){
invite.style.opacity="1";
invite.style.transform="translateY(0)";
}
});