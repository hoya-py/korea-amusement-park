// 상단 메뉴에 신청 버튼을 넣고, 누르면 Airtable 신청 폼을 화면 안 팝업으로 띄운다.
// 새 창으로 열면 Airtable 쿠키 동의 창이 떠서 embed 주소를 쓴다.
(() => {
  const FORM = "https://airtable.com/embed/appohmbDzMNFDPqkG/pagJLf93Vz9WDQeXO/form";
  const menu = document.querySelector(".top span");
  if (!menu) return;

  const open = document.createElement("button");
  open.type = "button";
  open.className = "apply-btn";
  open.textContent = "관심있는 놀이동산 신청하기";
  menu.append(open);

  // 방문 예정일(2026-12-23)이 지나면 지난 정보임을 알린다.
  if (Date.now() > Date.parse("2026-12-24T00:00:00+09:00")) {
    const notice = document.createElement("p");
    notice.className = "expired";
    notice.style.cssText = "margin:0;padding:8px 16px;background:#fff3cd;color:#5c4400;text-align:center";
    notice.textContent = "2026년 12월 22~23일 방문을 준비하며 쓴 글입니다. 운영시간과 할인은 지금과 다를 수 있습니다.";
    document.querySelector(".top").after(notice);
  }

  // 여행 이야기 글은 style.css를 쓰지 않으므로 팝업 모양은 여기서 넣는다.
  const style = document.createElement("style");
  style.textContent =
    ".apply{width:min(720px,96vw);height:min(720px,92vh);padding:0;border:0;border-radius:18px;overflow:hidden;background:#fff}" +
    ".apply[open]{display:flex;flex-direction:column}.apply::backdrop{background:#14123acc}" +
    ".apply-head{display:flex;justify-content:space-between;align-items:center;background:#14123a;color:#fff;padding:8px 18px}" +
    ".apply-head button{background:none;border:0;color:#fff;font-size:20px;cursor:pointer}" +
    ".apply iframe{flex:1;width:100%;border:0}";
  document.head.append(style);

  const dialog = document.createElement("dialog");
  dialog.className = "apply";
  dialog.setAttribute("aria-label", open.textContent);
  dialog.innerHTML =
    '<div class="apply-head"><strong></strong><button type="button" aria-label="닫기">✕</button></div>' +
    '<iframe title="놀이동산 신청 폼"></iframe>';
  dialog.querySelector("strong").textContent = open.textContent;
  document.body.append(dialog);

  open.addEventListener("click", () => {
    // 열 때마다 새로 불러와 제출 뒤에도 다시 신청할 수 있게 한다.
    dialog.querySelector("iframe").src = FORM;
    dialog.showModal();
  });
  dialog.querySelector("button").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
})();
