document.addEventListener("DOMContentLoaded",()=>{

if(window.innerWidth>1024){

const cards=document.querySelectorAll(".industry-card");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

cards.forEach(card=>card.classList.remove("is-active"));

entry.target.classList.add("is-active");

}

});

},{rootMargin:"-40% 0px -60% 0px"});

cards.forEach(card=>observer.observe(card));

}

});