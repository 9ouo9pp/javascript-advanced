const menuList = document.querySelectorAll(".navi > li");
const submenuList = document.querySelectorAll(".submenu li");
// console.log(submenuList);
let isSubmenuActive = false; // 서브메뉴 활성 상태
let activeMenu = null; // 현재 활성화 된 항목 확인

menuList.forEach((menu, index) => {
 menu.addEventListener("click", (e) => {
  const submenu = menu.querySelector(".submenu");
  const submenuHeight = submenu.scrollHeight;
  console.log(submenuHeight);

  e.preventDefault();
  console.log("메뉴 클릭");

  // 현재 활성화 된 메뉴가 있고,
  // 그 메뉴가 클릭 된 메뉴와 다르면 기존 메뉴의 서브메뉴 닫기
  if (activeMenu && activeMenu !== menu) {
   const activeSubmenu = activeMenu.querySelector(".submenu");
   isSubmenuActive = false;
   //  activeMenu.classList.remove("active");
   activeSubmenu.style.height = 0;
   console.log("열려있던 서브메뉴 닫힘!");
  }

  // 서브메뉴 활성 상태를 토글
  isSubmenuActive = !isSubmenuActive;

  if (isSubmenuActive) {
   //  menu.classList.add("active");
   submenu.style.height = `${submenuHeight}px`;
   activeMenu = menu;
   console.log(`${index + 1}번 메뉴의 서브메뉴 열림!`);
  } else {
   //  menu.classList.remove("active");
   submenu.style.height = 0;
   activeMenu = null;
   console.log(`${index + 1}번 메뉴의 서브메뉴 닫힘!`);
  }
 });
});

// 서브메뉴의 클릭 이벤트가 상위 메뉴로 전파되지 않도록 설정
submenuList.forEach((submenu) => {
 submenu.addEventListener("click", (e) => {
  e.stopPropagation();
 });
});
