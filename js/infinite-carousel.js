const carouselWrap = document.querySelector(".carousel-wrap");
const carousels = document.querySelectorAll(".carousel");

const carouselKeframes = {
  transform: ["translateX(0%)", "translateX(-100%)"],
};
const carouselOptions = {
  duration: 15000,
  iterations: Infinity,
};

let animations = [];

carousels.forEach((carousel) => {
  let animation = carousel.animate(carouselKeframes, carouselOptions);
  animations.push(animation);
});

carouselWrap.addEventListener("mouseover", () => {
  animations.forEach((animation) => animation.pause());
});
carouselWrap.addEventListener("mouseout", () => {
  animations.forEach((animation) => animation.play());
});
