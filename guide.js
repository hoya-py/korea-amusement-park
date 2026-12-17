// 판매 설정: 가격과 결제 페이지 주소가 정해지면 여기만 고친다.
const PRICE = "4,900원"; // 비워 두면 가격을 표시하지 않음
const PAY_URL = ""; // 결제 서비스의 상품 주소 (비어 있으면 구매하기를 누를 때 바로 다운로드)

const $ = id => document.getElementById(id);
if (PRICE) { $("price").textContent = PRICE; $("price").hidden = false; }

let timer;
const toast = text => {
  $("toast").textContent = text;
  $("toast").classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => $("toast").classList.remove("show"), 2500);
};

if (PAY_URL) { $("buy").href = PAY_URL; $("buy").removeAttribute("download"); }
else $("buy").addEventListener("click", () => toast("다운로드를 시작합니다"));

$("track").addEventListener("scroll", () => {
  const t = $("track");
  $("count").textContent = `${Math.round(t.scrollLeft / t.clientWidth) + 1} / ${t.children.length}`;
});

const like = on => { $("like").setAttribute("aria-pressed", on); $("like").textContent = on ? "♥" : "♡"; };
like(localStorage.getItem("guide-like") === "1");
$("like").addEventListener("click", () => {
  const on = $("like").getAttribute("aria-pressed") !== "true";
  like(on);
  localStorage.setItem("guide-like", on ? "1" : "0");
  toast(on ? "이 브라우저에 찜해 두었어요" : "찜을 해제했어요");
});

const links = [...document.querySelectorAll(".tabs a")];
const spy = () => {
  const current = links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top < 120).pop() || links[0];
  links.forEach(a => a.classList.toggle("on", a === current));
};
addEventListener("scroll", spy, { passive: true });
spy();
