const text = "Creative Developer & Designer";

let i = 0;

function typing(){
if(i < text.length){
document.querySelector(".typing").innerHTML += text.charAt(i);
i++;
setTimeout(typing,100);
}
}

window.onload = typing;


/* SCROLL ANIMATION */

const sections = document.querySelectorAll("section:not(.hero)");

window.addEventListener("scroll", ()=>{

sections.forEach(section=>{

let position = section.getBoundingClientRect().top;

if(position < window.innerHeight - 100){
section.classList.add("show");
}

});

});