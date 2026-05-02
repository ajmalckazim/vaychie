const section = document.querySelector(".horizontal-scroll");
const track = document.querySelector(".scroll-track");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const sectionTop = section.offsetTop;
  const sectionHeight = section.offsetHeight - window.innerHeight;

  const scrollProgress = (scrollTop - sectionTop) / sectionHeight;

  if (scrollProgress >= 0 && scrollProgress <= 1) {
    const maxTranslate = track.scrollWidth - window.innerWidth;
    track.style.transform = `translateX(-${scrollProgress * maxTranslate}px)`;
  }
});



const counters = document.querySelectorAll('.count');

counters.forEach(counter => {

const updateCount = () => {

const target = +counter.getAttribute('data-target');
const current = +counter.innerText;

const increment = target / 100;

if(current < target){
counter.innerText = Math.ceil(current + increment);
setTimeout(updateCount,20);
}
else{
counter.innerText = target;
}

};

updateCount();

});

