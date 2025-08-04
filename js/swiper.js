const swBanner = new Swiper(".sw-banner", {
 //  spaceBetween: 30,
 centeredSlides: true,
 loop: true,
 speed: 1000,
 autoplay: {
  delay: 2500,
  disableOnInteraction: false,
 },
 pagination: {
  el: ".swiper-pagination",
  clickable: true,
 },
 navigation: {
  nextEl: ".swiper-button-next",
  prevEl: ".swiper-button-prev",
 },
});

const swBannerElement = document.querySelector(".sw-banner");
const swPlayBtn = document.querySelector(".playBtn");
const swPauseBtn = document.querySelector(".pauseBtn");

// 마우스 올리면 일시정지 기능
swBannerElement.addEventListener("mouseover", () => {
 swBanner.autoplay.stop();
});
// 마우스 벗어나면 재생 기능
swBannerElement.addEventListener("mouseout", () => {
 swBanner.autoplay.start();
});

// play, pause 버튼 기능
swPauseBtn.addEventListener("click", () => {
 swBanner.autoplay.stop();
 console.log("스와이퍼 일시정지");
});
swPlayBtn.addEventListener("click", () => {
 swBanner.autoplay.start();
 console.log("스와이퍼 재생");
});
