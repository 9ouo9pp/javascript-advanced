// section1 이미지 애니메이션
const section1Ani = gsap.timeline();

section1Ani
 .to("#section1 .item-img", {
  rotation: 720,
  scale: 0,
  borderRadius: "50%",
 })
 .to("#section1 .item-img", {
  rotation: 0,
  scale: 1.2,
  borderRadius: 0,
 });

ScrollTrigger.create({
 animation: section1Ani, // 미리 정의된 GSAP 애니메이션 타임라인 객체
 trigger: "#section1", // 스크롤 트리거를 활성화할 요소
 start: "top top",
 end: "+=2000",
 scrub: true,
 pin: true,
 markers: true,
});

// section2 이미지 순차적으로 나오기
const section2Ani = gsap.timeline();

section2Ani
 .from("#section2 .img1", {
  y: -100,
  opacity: 0,
 })
 .from("#section2 .img2", {
  y: 100,
  opacity: 0,
 })
 .from("#section2 .img3", {
  y: -100,
  opacity: 0,
 });

ScrollTrigger.create({
 animation: section2Ani, // 미리 정의된 GSAP 애니메이션 타임라인 객체
 trigger: "#section2", // 스크롤 트리거를 활성화할 요소
 start: "top top",
 end: "+=2000",
 scrub: true, // 스크롤 동기화
 pin: true, // 고정
 markers: true, // 마커
});

// section3 이미지 랜덤으로 나오기
const section3Ani = gsap.timeline();

section3Ani.from("#section3 .item-img", {
 y: -100,
 opacity: 0,
 ease: "back.out(4)",
 stagger: {
  amount: 3,
  from: "random",
 },
});

ScrollTrigger.create({
 animation: section3Ani,
 trigger: "#section3",
 start: "top top",
 end: "+=2000",
 scrub: true,
 pin: true,
 markers: true,
});

// section4 이미지 축소하기
const section4Ani = gsap.timeline();

section4Ani.from("#section4 .item-img", {
 opacity: 0,
 scale: 5,
});

ScrollTrigger.create({
 animation: section4Ani,
 trigger: "#section4",
 start: "top top",
 end: "+=2000",
 scrub: true,
 pin: true,
 markers: true,
});

// section5 텍스트 애니메이션
const section5Ani = gsap.timeline();

section5Ani
 .to("#section5 .text1", { x: "200%", opacity: 0 }, "text")
 .to("#section5 .text2", { x: "-200%", opacity: 0 }, "text")
 .to("#section5 .text3", { x: "200%", opacity: 0 }, "text")
 .to("#section5 .text4", { x: "-200%", opacity: 0 }, "text");

ScrollTrigger.create({
 animation: section5Ani,
 trigger: "#section5",
 start: "top top",
 end: "+=2000",
 scrub: true,
 pin: true,
 markers: true,
});
