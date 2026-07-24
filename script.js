let noBtn = document.getElementById("noBtn");
let yesBtn = document.getElementById("yesBtn");

yesBtn.onclick = () => {

nextPage(2);

};

function nextPage(page){

document.querySelectorAll(".page").forEach(p=>{

p.classList.remove("active");

});

document.getElementById("page"+page).classList.add("active");

}

// Make NO button run away

document.addEventListener("mousemove", function(e){

const x = e.clientX;
const y = e.clientY;

const rect = noBtn.getBoundingClientRect();

const dx = x - (rect.left + rect.width/2);
const dy = y - (rect.top + rect.height/2);

const distance = Math.sqrt(dx*dx + dy*dy);

if(distance < 120){

let newX = Math.random()*(window.innerWidth-120);

let newY = Math.random()*(window.innerHeight-60);

noBtn.style.left = newX+"px";

noBtn.style.top = newY+"px";

}

});