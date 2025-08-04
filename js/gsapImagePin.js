const sectionList = document.querySelectorAll(".item");
const section3 = document.querySelector("#section3");
const section4 = document.querySelector("#section4");

// ScrollTrigger.create({
//   trigger: "#section3", // 스크롤 트리거를 활성화할 요소
//   start: "top top",
//   pin: true,
//   markers: true,
//   pinSpacing: false,
// });
// ScrollTrigger.create({
//   trigger: "#section4", // 스크롤 트리거를 활성화할 요소
//   start: "top top",
//   pin: true,
//   markers: true,
//   pinSpacing: false,
// });

//위에 있는 것을 생성하는 함수
sectionList.forEach((section) => {
  ScrollTrigger.create({
    trigger: section, // 스크롤 트리거를 활성화할 요소
    start: "top top",
    pin: true,
    markers: true,
    pinSpacing: false,
  });
});
